"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type ShelfProject = {
  slug: string;
  title: string;
  blurb: string;
  category: string;
  award?: string;
  stack: string[];
  cover?: { src: string; alt: string };
  demo?: string;
  repoUrl?: string;
  color: string;
};

/**
 * Projects standing on a shelf as spines, each in a colour from its own
 * screenshot. Hovering (or focusing, or tapping) a spine opens it to show the
 * screenshot and what the project is. On small screens the spines stack and
 * open downwards.
 */
export default function ProjectShelf({ projects }: { projects: ShelfProject[] }) {
  const [open, setOpen] = useState(projects[0]?.slug ?? "");

  return (
    <div className="mt-8">
      <ul className="shelf" aria-label="Projects">
        {projects.map((p, i) => {
          const isOpen = p.slug === open;
          return (
            <li
              key={p.slug}
              className={`shelf-item ${isOpen ? "shelf-item-open" : ""}`}
              style={{ "--spine": p.color } as React.CSSProperties}
              onMouseEnter={() => setOpen(p.slug)}
            >
              <button
                type="button"
                className="shelf-spine"
                aria-expanded={isOpen}
                aria-controls={`shelf-${p.slug}`}
                onClick={() => setOpen(p.slug)}
                onFocus={() => setOpen(p.slug)}
              >
                <span className="font-mono text-[10.5px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
                <span className="shelf-spine-title">{p.title}</span>
                {p.award ? (
                  <span className="shelf-spine-award" title={p.award} aria-label={p.award}>
                    ★
                  </span>
                ) : (
                  <span aria-hidden="true" className="h-3" />
                )}
              </button>

              <div id={`shelf-${p.slug}`} className="shelf-cover">
                {p.cover ? (
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/15 bg-black/20">
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(max-width: 768px) 90vw, 460px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : null}
                <p className="mt-4 font-mono text-[11px] uppercase tracking-label opacity-75">{p.category}</p>
                <h3 className="mt-1 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{p.title}</h3>
                {p.award ? (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[12.5px]">
                    <span aria-hidden="true">★</span> {p.award}
                  </p>
                ) : null}
                <p className="mt-2.5 text-[14.5px] leading-relaxed opacity-90">{p.blurb}</p>
                <p className="mt-3 font-mono text-[11.5px] opacity-75">{p.stack.slice(0, 5).join(" · ")}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/projects/${p.slug}`} className="shelf-btn shelf-btn-solid">
                    Open project
                  </Link>
                  {p.demo ? (
                    <a href={p.demo} target="_blank" rel="noreferrer noopener" className="shelf-btn">
                      Live ↗
                    </a>
                  ) : null}
                  {p.repoUrl ? (
                    <a href={p.repoUrl} target="_blank" rel="noreferrer noopener" className="shelf-btn">
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {/* the shelf board, drawn in the desk illustration's hand-drawn line */}
      <svg viewBox="0 0 1000 14" preserveAspectRatio="none" className="h-3.5 w-full text-text" aria-hidden="true">
        <path d="M2,4 C200,2 420,6 640,3 C800,2 900,5 998,3 L998,10 C780,12 520,9 300,11 C160,12 60,10 2,11 Z" fill="var(--il-surface, var(--surface))" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
