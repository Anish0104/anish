export type TimelineEntry = {
  key: string;
  kind: "work" | "school";
  dates: string;
  name: string;
  role: string;
  summary: string;
  tags: string[];
};

function Icon({ kind }: { kind: TimelineEntry["kind"] }) {
  return kind === "school" ? (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 9l10-5 10 5-10 5L2 9Z" />
      <path d="M6 11v5c2 2 10 2 12 0v-5" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

/** Experience and education on one line, cards alternating sides. */
export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="timeline mt-12">
      {entries.map((e, i) => (
        <li key={e.key} className={`timeline-item ${i % 2 ? "timeline-right" : "timeline-left"}`}>
          <span className="timeline-dot" aria-hidden="true" />
          <article className={`timeline-card ${e.kind === "school" ? "timeline-card-school" : ""}`}>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              <Icon kind={e.kind} /> {e.dates}
            </p>
            <h3 className="mt-2 font-poster text-[22px] uppercase leading-tight tracking-[0.02em] text-text">{e.name}</h3>
            <p className="mt-1 text-[14px] text-muted">{e.role}</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-text-soft">{e.summary}</p>
            {e.tags.length ? (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {e.tags.map((t) => (
                  <li key={t} className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text-soft">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
