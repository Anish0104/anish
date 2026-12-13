"use client";

import { useState } from "react";

/** Margin's retrieval before and after adding the cross-encoder reranker. */
const STATES = [
  { key: "before", label: "Bi-encoder only", hit1: 77.5 },
  { key: "after", label: "+ cross-encoder reranker", hit1: 90.0 },
] as const;

export default function MarginToggle() {
  const [i, setI] = useState(1);
  const current = STATES[i];
  return (
    <figure className="mt-6 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[15px] font-semibold text-text">Hit@1 on 40 answerable questions</span>
        <div className="inline-flex rounded-full border border-border p-0.5 font-mono text-[11.5px]" role="radiogroup" aria-label="Retrieval setup">
          {STATES.map((s, k) => (
            <button
              key={s.key}
              type="button"
              role="radio"
              aria-checked={i === k}
              onClick={() => setI(k)}
              className={`rounded-full px-3 py-1 transition-colors ${i === k ? "bg-accent text-white dark:text-[#15161a]" : "text-text-soft hover:text-text"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </figcaption>
      <div className="mt-5">
        <div className="relative h-9 overflow-hidden rounded-lg bg-surface-2">
          <div
            className="flex h-full items-center justify-end rounded-lg bg-accent pr-3 transition-[width] duration-700 ease-[cubic-bezier(0.3,1.3,0.5,1)]"
            style={{ width: `${current.hit1}%` }}
          >
            <span className="font-mono text-[13px] font-semibold text-white dark:text-[#15161a]">{current.hit1.toFixed(1)}%</span>
          </div>
          <div className="absolute inset-y-0 border-l border-dashed border-text/40" style={{ left: "77.5%" }} aria-hidden="true" />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-faint">
          <span>0%</span>
          <span>100%</span>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-[1.55] text-muted">
        {i === 1
          ? "Re-scoring the top candidates with a cross-encoder put the right passage first 12.5 points more often. MRR@7 with the reranker: 0.95."
          : "The bi-encoder alone ranks the right passage first on 31 of 40 answerable questions. Switch on the reranker."}
      </p>
    </figure>
  );
}
