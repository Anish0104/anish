import { knowledge, type Source, type Unit } from "@/lib/knowledge";

/**
 * Answers questions about Anish by quoting the site, Margin-style.
 *
 * Retrieval is BM25 over single sentences, with each sentence's context
 * (project title, role, section) folded in for matching. The answer is the
 * matching sentences themselves, each with the page it came from. Nothing is
 * generated, so nothing can be made up. When the best match is weak, or the
 * question is about something the site does not cover, it declines.
 */

export type AskResult =
  | { status: "answer"; quotes: { text: string; source: Source }[] }
  | { status: "decline"; reason: "no-match" | "personal" | "empty" };

const STOP = new Set(
  "a an and are as at be been like whats used use using catch caught but by can could did do does doing for from had has have how i if in into is it its me my of on or our so than that the their them then there these they this to was were what when where which who whom why will with would you your yours anish anish's he his him tell about please know any some much many give show also just ever got get".split(
    " "
  )
);

/** Words people use for the same thing as the site does. */
const SYNONYMS: Record<string, string[]> = {
  gpu: ["a100", "l40s", "slurm"],
  gpus: ["a100", "l40s", "slurm"],
  hackathon: ["hack", "won", "place", "award"],
  hackathons: ["hack", "won", "place", "award"],
  win: ["won", "place", "award"],
  won: ["award", "place"],
  award: ["won", "place"],
  awards: ["won", "place", "award"],
  school: ["university", "education", "rutgers"],
  study: ["university", "education", "ms"],
  degree: ["ms", "b.tech", "education"],
  graduate: ["may", "2027", "ms"],
  graduation: ["may", "2027", "ms"],
  rag: ["retrieval", "cited", "citation"],
  llm: ["language", "model", "ollama", "groq", "gemini"],
  llms: ["language", "model", "ollama", "groq", "gemini"],
  agent: ["agents", "evaluation", "trajectory"],
  agents: ["agent", "evaluation", "trajectory"],
  paper: ["manuscript", "research", "status"],
  publication: ["manuscript", "copyright", "research"],
  research: ["manuscript", "study", "lab"],
  healthcare: ["clinical", "health", "patient"],
  clinical: ["health", "patient", "blood"],
  contact: ["email", "reach"],
  email: ["contact", "reach"],
  teach: ["teaching", "assistant", "grade"],
  ta: ["teaching", "assistant"],
  python: ["python"],
  cloud: ["render", "vercel", "docker", "cloudflare"],
  deploy: ["deployed", "docker", "render", "vercel"],
  vision: ["yolov8", "opencv", "tracking"],
  gpa: ["gpa", "cgpa"],
  database: ["qdrant", "chromadb", "postgresql", "sqlite", "mongodb", "supabase"],
  leak: ["leakage", "label", "answer"],
  label: ["leak"],
  vector: ["qdrant", "chromadb", "vectorize", "embedding"],
};

/** The same table keyed by stem, so "databases" finds "database". */
const SYNONYMS_BY_STEM: Record<string, string[]> = Object.fromEntries(
  Object.entries(SYNONYMS).map(([key, values]) => [stem(key), values])
);

/** Questions the site should not try to answer from its pages. */
const PERSONAL =
  /\b(salary|pay|paid|compensation|visa|sponsor|sponsorship|citizen|citizenship|green card|h-?1b|opt|cpt|age|how old|married|religion|relationship|girlfriend|phone number|home address|politics|political)\b/i;

function stem(word: string) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function tokens(text: string): string[] {
  const raw = text.toLowerCase().match(/[a-z0-9@][a-z0-9@.+#/-]*[a-z0-9+#]|[a-z0-9]/g) ?? [];
  const out: string[] = [];
  for (const word of raw) {
    // Keep "auc-roc" and "a100/l40s" whole, and also as their parts.
    const parts = word.split(/[-/]/).filter(Boolean);
    for (const t of parts.length > 1 ? [word, ...parts] : [word]) {
      if (STOP.has(t) || (t.length < 2 && !/\d/.test(t))) continue;
      out.push(stem(t));
    }
  }
  return out;
}

type Indexed = { unit: Unit; tf: Map<string, number>; length: number; textTerms: Set<string> };

const indexed: Indexed[] = knowledge.map((unit) => {
  const terms = [...tokens(unit.text), ...tokens(unit.context)];
  const tf = new Map<string, number>();
  for (const term of terms) tf.set(term, (tf.get(term) ?? 0) + 1);
  return { unit, tf, length: terms.length, textTerms: new Set(tokens(unit.text)) };
});
const averageLength = indexed.reduce((n, d) => n + d.length, 0) / Math.max(indexed.length, 1);
const documentFrequency = new Map<string, number>();
for (const doc of indexed) for (const term of doc.tf.keys()) documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);

function idf(term: string) {
  const df = documentFrequency.get(term) ?? 0;
  return Math.log(1 + (indexed.length - df + 0.5) / (df + 0.5));
}

function bm25(doc: Indexed, weights: Map<string, number>) {
  const k1 = 1.2;
  const b = 0.75;
  let score = 0;
  for (const [term, weight] of weights) {
    const f = doc.tf.get(term);
    if (!f) continue;
    score += weight * idf(term) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * doc.length) / averageLength)));
  }
  return score;
}

/**
 * Below these, the best match is not good enough to quote. The score is
 * normalised by the most the question's own words could score, so short and
 * long questions are held to the same bar. Tuned on scripts/ask-check.ts.
 */
const MIN_RELATIVE = 0.28;
const MIN_COVERAGE = 0.5;

export function ask(question: string): AskResult {
  const trimmed = question.trim().slice(0, 300);
  if (!trimmed) return { status: "decline", reason: "empty" };
  if (PERSONAL.test(trimmed)) return { status: "decline", reason: "personal" };

  const original = [...new Set(tokens(trimmed))];
  if (original.length === 0) return { status: "decline", reason: "no-match" };

  const weights = new Map<string, number>();
  for (const term of original) {
    weights.set(term, 1);
    for (const extra of SYNONYMS_BY_STEM[term] ?? []) {
      const t = stem(extra);
      if (!weights.has(t)) weights.set(t, 0.4);
    }
  }

  const scored = indexed
    .map((doc) => {
      // Coverage counts only the visitor's own words, in the sentence or its context.
      const matched = original.filter(
        (term) => doc.tf.has(term) || (SYNONYMS_BY_STEM[term] ?? []).some((s) => doc.tf.has(stem(s)))
      ).length;
      return { doc, score: bm25(doc, weights), coverage: matched / original.length };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  const ceiling = original.reduce((n, term) => n + idf(term) * 2.2, 0) || 1;
  const best = scored[0];
  if (!best || best.score / ceiling < MIN_RELATIVE || best.coverage < MIN_COVERAGE) {
    return { status: "decline", reason: "no-match" };
  }

  const quotes: { text: string; source: Source }[] = [];
  const seen = new Set<string>();
  const sources = new Set<string>();
  for (const r of scored) {
    if (quotes.length >= 3) break;
    if (r.score < best.score * 0.6 || r.coverage < best.coverage) continue;
    // One quote per write-up, so an answer is not three sentences of one essay.
    if (r.doc.unit.source.href.startsWith("/write-ups") && sources.has(r.doc.unit.source.label)) continue;
    if (seen.has(r.doc.unit.text)) continue;
    seen.add(r.doc.unit.text);
    // A sentence that is too short to stand alone brings the next one with it.
    const unit = r.doc.unit;
    const text = unit.follow && unit.text.split(" ").length < 14 ? `${unit.text} ${unit.follow}` : unit.text;
    if (unit.follow) seen.add(unit.follow);
    quotes.push({ text, source: unit.source });
    sources.add(unit.source.label);
  }
  return { status: "answer", quotes };
}
