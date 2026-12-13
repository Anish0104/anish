/**
 * Long-form write-ups: what the problem was, what went wrong, and what was
 * measured. Every number here comes from the project's own repository or
 * from approved resume wording. The BEHRT write-up never names the dataset,
 * the health system, the supervisor, or any patient or row count.
 */

export type WriteupSection = { heading: string; paragraphs: string[] };

export type Writeup = {
  slug: string;
  title: string;
  /** Project page this belongs to, if any. */
  projectSlug?: string;
  summary: string;
  readingMinutes: number;
  updated: string;
  sections: WriteupSection[];
  links: { label: string; href: string }[];
};

export const writeups: Writeup[] = [
  {
    slug: "agent-evaluation-platform",
    title: "Grading the path, not just the answer",
    projectSlug: "agent-evaluation-platform",
    summary:
      "An agent can finish a refund correctly and still have skipped the check that made it safe. This harness records every tool call so that kind of failure shows up.",
    readingMinutes: 4,
    updated: "Dec 2026",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Most agent evaluations look at the end state. Did the refund go through? Is the ticket resolved? That misses a whole class of failure: the agent that gets the right outcome by luck or by skipping a step it was supposed to take.",
          "A customer-support refund is a good example. The correct procedure is to look up the order, check that the return actually arrived and passed inspection, ask for approval, issue the refund, and close the ticket. An agent that skips the return check will still produce a correct refund whenever the return happens to be fine. The outcome check passes. The behaviour is wrong.",
        ],
      },
      {
        heading: "What I built",
        paragraphs: [
          "The platform runs agents against a mock electronics retailer. Every tool call goes through a gateway that validates the arguments, checks permissions, enforces call and time budgets, and logs the request and the result before anything touches business state.",
          "Each scenario is a versioned task with a fixture: an order, a customer, a return status and a reviewer decision. After a run, two kinds of evaluators read the trace. Outcome evaluators check the final state of orders, refunds and tickets. Trajectory evaluators check the order of events, for example that a return lookup finished before any approval was requested, or that the agent stopped after an access-denied error instead of trying again.",
          "Results are stored in PostgreSQL with SQLAlchemy and Alembic migrations, and the whole stack runs in Docker Compose.",
        ],
      },
      {
        heading: "How I tested the evaluators",
        paragraphs: [
          "Before trusting the graders on a real model, I needed agents whose behaviour I knew exactly. So the first comparison uses 2 scripted agents. One follows the full procedure. The other is deliberately faulty: it skips the return lookup and goes straight to approval.",
          "Across 6 development scenarios that is 12 runs. All 12 pass the outcome checks. The trajectory evaluators flag 4 of them, all from the faulty agent: the eligible refund it completed without checking, two refusals where it tried to get approval for a return that should have stopped it, and a rejected approval where it still never looked at the return. In the other two scenarios, a wrong-customer access attempt and an order that was already refunded, both agents behave identically, and the graders correctly pass both.",
          "That is the result I wanted to see. The outcome evaluator alone would have called the faulty agent perfect.",
        ],
      },
      {
        heading: "What went wrong along the way",
        paragraphs: [
          "Counting tool calls was less obvious than it sounds. I count every call the agent asked for, including malformed ones, unknown tools, permission rejections, and the call that broke the budget. Counting only successful calls hid how much an agent was flailing.",
          "Deadlines are cooperative: they are checked before and after each tool call, not enforced by killing a thread. If a tool finishes after the deadline, its real effect on the environment is recorded rather than rolled back, because pretending it never happened would make the trace lie.",
          "When a run breaks a limit, the evaluators are marked not evaluated instead of failed. A timeout is not evidence that the agent behaved badly, and scoring it as a failure would mix infrastructure problems into behaviour scores.",
        ],
      },
      {
        heading: "What this is not",
        paragraphs: [
          "Six development scenarios and two scripted agents validate the harness: the trace order, the isolation between agent and fixture, and the graders themselves. They are not a benchmark and they say nothing about how a real model behaves. There is a local Ollama agent wired up as the next step, and that is where the interesting numbers will come from.",
        ],
      },
    ],
    links: [{ label: "Repository", href: "https://github.com/Anish0104/agent_evaluation_platform" }],
  },
  {
    slug: "margin",
    title: "A campus assistant that is not allowed to write the answer",
    projectSlug: "margin",
    summary:
      "Margin answers Rutgers questions only with exact quotes from source documents. The language model chooses a sentence; Python copies it. Here is how that works and where it still fails.",
    readingMinutes: 4,
    updated: "Dec 2026",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "University policy questions have exact answers buried in long pages: how many credits a degree needs, who approves a thesis, how interlibrary loan works. A chatbot that paraphrases those answers will sooner or later state a rule that does not exist, and a student has no way to tell.",
          "So I set one hard rule for Margin: the language model never writes answer text. It can only point at a sentence that already exists in a source document, or decline.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Documents come from an explicit allowlist of public Rutgers pages and are reviewed before they enter the index. They are split into sentences that never cross a line break, so headings and list items stay separate, and packed into chunks of about 150 words.",
          "A question is first filtered by campus and program, then matched against chunk embeddings from MiniLM. The top 7 chunks are rescored by a cross-encoder and the best 3 are kept. If even the best passage scores below a cutoff, Margin declines before the model is involved at all.",
          "Otherwise the 8 best sentences, each with its section heading, are offered to a small local model. A JSON schema only lets it return one of those sentence IDs or 0 for no answer, along with the words that state the answer. If those words are not actually in the chosen sentence, the answer is declined. Python then returns the exact sentence with its citation.",
        ],
      },
      {
        heading: "What I measured",
        paragraphs: [
          "The benchmark has 60 labeled questions: 40 that the documents answer and 20 that they do not, such as tuition or dining hours. Reranking raised retrieval Hit@1 from 77.5% to 90.0%, with an MRR@7 of 0.95. On the baseline run, 37 of 40 supported answers were correct under AI-assisted review, 16 of 20 unsupported questions were correctly declined, and citation validity was 100% on the local Ollama baseline.",
          "Citation validity only proves that a quote exists in the source. It does not prove the quote answers the question, which is why the correctness numbers matter more.",
        ],
      },
      {
        heading: "What went wrong",
        paragraphs: [
          "The first version declined only 7 of 20 unanswerable questions. It would answer a tuition question with a real sentence about thesis credits: on topic, correctly cited, and useless. Tightening the passage cutoff and offering fewer, better sentences helped most.",
          "I also tried having the model label every candidate sentence as answers, related, or points elsewhere. It declined all 20 unanswerable questions, but it also declined 21 of the 40 answerable ones. I reverted it. A design that refuses everything is not safe, just unhelpful.",
          "The remaining errors have one main cause: the model picks sentences that point to information, such as \"View steps on how to...\", instead of sentences that state it. In most of those cases the reranker had already ranked the right sentence first.",
        ],
      },
      {
        heading: "Limits",
        paragraphs: [
          "The corpus is five pages, and the benchmark questions were written from the same documents, so this is a development benchmark, not an independent accuracy measure. Answers are a single sentence, so anything that spans two sentences comes back incomplete.",
        ],
      },
    ],
    links: [
      { label: "Repository", href: "https://github.com/Anish0104/campus-knowledge-assistant" },
      { label: "Live demo", href: "https://campus-knowledge-assistant-dza6.onrender.com" },
    ],
  },
  {
    slug: "behrt-blood-pressure",
    title: "Predicting blood-pressure control from patient histories",
    summary:
      "Fine-tuning a BEHRT-style transformer on longitudinal health records, the label leak that made the first result too good, and what the model actually beats.",
    readingMinutes: 4,
    updated: "Dec 2026",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Hypertension is common and hard to keep controlled. The question for this project was whether a model reading a patient's history (diagnoses, medications, lab results, vital signs, procedures and orders, in the order they happened) can predict whether their blood pressure will be controlled at their next reading, defined as systolic under 140 and diastolic under 90.",
          "This is research I started as an intern at the MIARC lab and continue as a research assistant with Rutgers' Office of Advanced Research Computing. The clinical data is restricted, so this write-up covers methods and model metrics but no dataset details.",
        ],
      },
      {
        heading: "Building the input",
        paragraphs: [
          "BEHRT treats a patient's history like a sentence. Each visit becomes a group of tokens, with age and visit position added the way a language model adds position. I built timelines from six kinds of records and added them one at a time, checking each addition before the next.",
          "The first real bug was in diagnosis grouping. Codes were stored without the decimal point that the grouping table expected, so only 12.8% of diagnoses matched a category. Nothing crashed; the data just quietly disappeared. After the fix, 99.5% matched across 513 categories.",
          "The model was first pretrained with masked-token prediction on these sequences, then fine-tuned for the blood-pressure task, using a multi-stage Slurm workflow on the university's A100 and L40S GPUs.",
        ],
      },
      {
        heading: "The result that was too good",
        paragraphs: [
          "The first fine-tuning run reached a validation AUC of 0.986. That is not a clinical model, that is a leak. The input sequence still contained blood-pressure readings from the same day as the label, so the model was mostly reading the answer.",
          "I regenerated the dataset so every input stops 30 days before the reading it predicts. The validation AUC dropped to about 0.73, which is in the range published BEHRT-style models report and is a number I can defend.",
        ],
      },
      {
        heading: "What I measured",
        paragraphs: [
          "On a held-out test set the model scored an AUC-ROC of 0.728 and an AUC-PR of 0.846. The gap between validation and test was 0.004, so it is not overfitting the validation split. I treat AUC-ROC as the headline number, because AUC-PR depends heavily on how common the positive class is.",
          "The comparison that matters is against a simpler model. An XGBoost baseline on aggregated features (demographics, visit counts, frequent diagnoses and medication classes, and the last blood pressure) scored about 0.70 AUC-ROC. The transformer beats it by roughly 2.7 points. In the follow-up subgroup analysis it stays ahead by 0.026 to 0.030 AUC across 4 follow-up windows.",
          "We also ran batch evaluation across 9 two-drug antihypertensive cohorts. Beta-blocker combinations scored highest, at AUC-ROC 0.721 to 0.727. That spread is small, and I would not read it as a clinical finding without confidence intervals, which is part of the work still to do.",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "The workflow and subgroup results have gone to a five-member clinician and ML team, and I am co-authoring the manuscript. The next steps are confidence intervals, calibration, and checking whether the advantage over XGBoost holds within each medication group.",
        ],
      },
    ],
    links: [],
  },
];

export function getWriteup(slug: string) {
  return writeups.find((w) => w.slug === slug);
}

export function writeupForProject(projectSlug: string) {
  return writeups.find((w) => w.projectSlug === projectSlug);
}
