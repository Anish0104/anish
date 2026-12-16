"use client";

import Link from "next/link";
import { useState } from "react";
import { email } from "@/data/profile";
import { ASK_EVENT, type AskSignal, unlockBadge } from "@/lib/companion-fun";

type Quote = { text: string; source: { label: string; href: string } };
type Result =
  | { status: "answer"; quotes: Quote[] }
  | { status: "decline"; reason: "no-match" | "personal" | "empty" };

const SUGGESTIONS = [
  "What did you build at Rutgers Health Hack?",
  "What GPUs have you trained on?",
  "How did you catch the label leak?",
  "What is Margin's Hit@1?",
];

/**
 * Questions about Anish, answered only with sentences quoted from this site.
 * Nothing is generated: each answer is the matching sentences with a link to
 * where they come from, and it declines when the site does not cover it.
 */
export default function AskBox() {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  // Tells Mini Anish where the answer landed, once it has been painted.
  function announce(found: boolean) {
    window.requestAnimationFrame(() => {
      const box = document.getElementById("ask-result")?.getBoundingClientRect();
      const docX = box ? box.left + Math.min(box.width * 0.25, 160) + window.scrollX : window.innerWidth / 2;
      window.dispatchEvent(new CustomEvent(ASK_EVENT, { detail: { phase: "answer", found, docX } satisfies AskSignal }));
    });
  }

  async function submit(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setLoading(true);
    setAsked(q);
    window.dispatchEvent(new CustomEvent(ASK_EVENT, { detail: { phase: "start" } satisfies AskSignal }));
    unlockBadge("curious");
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const next = (await res.json()) as Result;
      setResult(next);
      announce(next.status === "answer");
    } catch {
      setResult({ status: "decline", reason: "no-match" });
      announce(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="ask-heading" className="mt-10 sm:mt-12">
      <h2 id="ask-heading" className="sr-only">
        Ask about my work
      </h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submit(question);
        }}
        className="flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-2.5 shadow-card focus-within:border-border-strong"
      >
        <label htmlFor="ask-input" className="sr-only">
          Ask about my work
        </label>
        <input
          id="ask-input"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask about my work…"
          maxLength={300}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-[15.5px] text-text outline-none placeholder:text-faint"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="shrink-0 rounded-full bg-text px-4 py-1.5 font-mono text-[12px] text-bg transition-opacity disabled:opacity-40"
        >
          {loading ? "…" : "Ask"}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-[11.5px] text-faint">Try:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setQuestion(s);
              void submit(s);
            }}
            className="rounded-full border border-border px-2.5 py-1 text-[12.5px] text-text-soft transition-colors hover:border-border-strong hover:text-text"
          >
            {s}
          </button>
        ))}
      </div>

      {result ? (
        <div id="ask-result" aria-live="polite" className="mt-5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <p className="font-mono text-[11px] uppercase tracking-label text-muted">{asked}</p>
          {result.status === "answer" ? (
            <ul className="mt-3 space-y-4">
              {result.quotes.map((quote) => (
                <li key={quote.text}>
                  <blockquote className="border-l-2 border-accent pl-3 text-[15.5px] leading-[1.6] text-text">
                    {quote.text}
                  </blockquote>
                  <Link
                    href={quote.source.href}
                    className="link-underline mt-1.5 inline-block pl-3 font-mono text-[11.5px] text-accent"
                  >
                    {quote.source.label} →
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[15px] leading-[1.6] text-text-soft">
              {result.reason === "personal"
                ? "That's one to ask me directly. "
                : "I couldn't find that on this site, and this box only answers with what's written here, so it won't guess. "}
              <a href={`mailto:${email}`} className="link-underline text-accent">
                {email}
              </a>
            </p>
          )}
          <p className="mt-4 text-[12px] text-faint">
            Answers are sentences quoted from this site, with where they come from. Nothing is generated.
          </p>
        </div>
      ) : null}
    </section>
  );
}
