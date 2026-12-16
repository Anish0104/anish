"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PROJECT_LINES, sendMiniAnish } from "@/lib/companion-fun";
import BookScene from "./BookScene";

export type Book = {
  slug: string;
  title: string;
  tagline: string;
  blurb: string;
  category: string;
  award?: string;
  stack: string[];
  cover?: { src: string; alt: string };
  demo?: string;
  repoUrl?: string;
  color: string;
};

/** Small line emblem stamped near the top of each spine, by kind of project. */
function Emblem({ category }: { category: string }) {
  const paths: Record<string, string> = {
    "Retrieval & RAG": "M10.5 4a6.5 6.5 0 1 0 4.1 11.5l4.2 4.2 1.4-1.4-4.2-4.2A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z",
    "Healthcare Operations": "M2 12h4l2-5 3.5 10 2.5-7 1.5 2H22",
    "Applied AI": "M12 3c1 3.2 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-1.9 1-3.2 2-4 .2 1.5 1 2.4 2 2.7-.6-2.6.3-5.2.5-7.7Z",
    "AI agents": "M5 5h14v10H9l-4 4V5Zm4 4h6M9 12h4",
  };
  const d = paths[category] ?? "M12 3v18M3 12h18M6 6l12 12M18 6 6 18";
  const stroked = category !== "Retrieval & RAG";
  return (
    <span className="book-emblem" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill={stroked ? "none" : "currentColor"} stroke={stroked ? "currentColor" : "none"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

function Status({ book, compact = false }: { book: Book; compact?: boolean }) {
  if (book.award) {
    const first = book.award.split(",")[0];
    // Spines are narrow: long award names become "Award" there; the open book shows it all.
    const short = compact && first.length > 10 ? "Award" : first;
    return (
      <span className="book-pill" title={book.award}>
        <span className="text-[#c98a00]">★</span> {short}
      </span>
    );
  }
  if (book.demo) {
    return (
      <span className="book-pill">
        <span className="h-1.5 w-1.5 rounded-full bg-[#22a55a]" /> Live
      </span>
    );
  }
  return (
    <span className="book-pill">
      <span className="h-1.5 w-1.5 rounded-full bg-[#5b7bd6]" /> Source
    </span>
  );
}

export default function BookShelf({ books }: { books: Book[] }) {
  const [open, setOpen] = useState(books[0]?.slug ?? "");
  const pickTimer = useRef(0);

  // A visitor opening a book (not the first one open by default) sends Mini
  // Anish over to say his line about it, after a short dwell so sweeping the
  // mouse across the spines doesn't send him back and forth.
  const pick = (slug: string) => {
    if (slug === open) return;
    setOpen(slug);
    window.clearTimeout(pickTimer.current);
    pickTimer.current = window.setTimeout(() => {
      const el = document.querySelector<HTMLElement>(`[data-book="${slug}"]`);
      if (!el) return;
      const box = el.getBoundingClientRect();
      const book = books.find((b) => b.slug === slug);
      sendMiniAnish({
        surface: "home-2",
        docX: box.left + box.width / 2 + window.scrollX,
        say: PROJECT_LINES[slug] ?? `This is ${book?.title}!`,
        pose: "wave",
        ms: 2200,
      });
    }, 650);
  };
  useEffect(() => () => window.clearTimeout(pickTimer.current), []);

  // Opened from the explorer, or arriving at /#project-<slug>.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#project-(.+)$/);
      if (m && books.some((b) => b.slug === m[1])) {
        setOpen(m[1]);
        document.getElementById("projects")?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    const onOpen = (e: Event) => setOpen((e as CustomEvent<string>).detail);
    window.addEventListener("shelf-open-project", onOpen);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("shelf-open-project", onOpen);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [books]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("shelf-opened", { detail: open }));
  }, [open]);

  return (
    <>
      {/* Tablet and up: spines on a shelf, one open book. */}
      <div className="book-row" role="list">
        {books.map((b) => {
          const isOpen = b.slug === open;
          return (
            <div
              key={b.slug}
              role="listitem"
              className={`book ${isOpen ? "book-open" : ""}`}
              style={{ "--book": b.color } as React.CSSProperties}
              data-book={b.slug}
              onMouseEnter={() => pick(b.slug)}
            >
              <div className="book-leather" aria-hidden="true" />

              {/* closed: the spine */}
              <button
                type="button"
                className="book-spine"
                aria-expanded={isOpen}
                aria-label={`${b.title}: open`}
                onClick={() => pick(b.slug)}
                onFocus={() => pick(b.slug)}
                tabIndex={isOpen ? -1 : 0}
              >
                <span className="book-band" aria-hidden="true" />
                <Emblem category={b.category} />
                <span className="book-spine-title">{b.title}</span>
                <Status book={b} compact />
                <span className="book-band book-band-bottom" aria-hidden="true" />
              </button>

              {/* open: the cover, a painted scene with the details on top */}
              <div className="book-cover" aria-hidden={!isOpen}>
                {isOpen ? <BookScene slug={b.slug} /> : null}
                <div className="book-cover-shade" aria-hidden="true" />
                <div className="absolute right-4 top-4 z-[1]">
                  <Status book={b} />
                </div>
                <div className="relative flex h-full w-full flex-col items-center">
                  <h3 className="book-title">{b.title}</h3>
                  <p className="book-tagline">
                    <span aria-hidden="true" className="book-rule" />
                    {b.tagline}
                    <span aria-hidden="true" className="book-rule" />
                  </p>
                  <p className="book-blurb">{b.blurb}</p>
                  <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {b.stack.slice(0, 4).map((t) => (
                      <li key={t} className="book-tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {b.cover ? (
                    <div className="book-plate">
                      <Image src={b.cover.src} alt={b.cover.alt} fill sizes="22rem" className="object-cover object-top" />
                    </div>
                  ) : null}
                  <div className="mt-auto flex flex-wrap justify-center gap-2.5 pt-4">
                    <Link href={`/projects/${b.slug}`} className="book-btn book-btn-light" tabIndex={isOpen ? 0 : -1}>
                      Open project →
                    </Link>
                    {b.demo ? (
                      <a href={b.demo} target="_blank" rel="noreferrer noopener" className="book-btn book-btn-dark" tabIndex={isOpen ? 0 : -1}>
                        Live ↗
                      </a>
                    ) : b.repoUrl ? (
                      <a href={b.repoUrl} target="_blank" rel="noreferrer noopener" className="book-btn book-btn-dark" tabIndex={isOpen ? 0 : -1}>
                        GitHub ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Phones: one card per book. */}
      <ul className="book-list">
        {books.map((b) => (
          <li key={b.slug} className="book-card" style={{ "--book": b.color } as React.CSSProperties}>
            <BookScene slug={b.slug} />
            <div className="book-cover-shade" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="book-serif text-[28px] font-semibold leading-tight">{b.title}</h3>
                  <p className="book-serif text-[16px] italic opacity-90">{b.tagline}</p>
                </div>
                <Status book={b} />
              </div>
              {b.cover ? (
                <div className="book-plate mt-3">
                  <Image src={b.cover.src} alt={b.cover.alt} fill sizes="90vw" className="object-cover object-top" />
                </div>
              ) : null}
              <p className="book-serif mt-3 text-[17px] leading-relaxed">{b.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link href={`/projects/${b.slug}`} className="book-btn book-btn-light">
                  Open project →
                </Link>
                {b.demo ? (
                  <a href={b.demo} target="_blank" rel="noreferrer noopener" className="book-btn book-btn-dark">
                    Live ↗
                  </a>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
