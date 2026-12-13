"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import type { Artwork } from "@/data/art";
import type { Book } from "@/data/books";
import ArtWall from "./ArtWall";
import Bookshelf from "./Bookshelf";

const TABS = [
  { id: "bookshelf", label: "bookshelf", heading: "Bookshelf", showHeading: false },
  { id: "art-wall", label: "art wall", heading: "Art wall", showHeading: false },
] as const;

type TabId = (typeof TABS)[number]["id"];

function isTabId(value: string): value is TabId {
  return TABS.some((t) => t.id === value);
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getSnapshot(): TabId | null {
  const hash = window.location.hash.replace("#", "");
  return isTabId(hash) ? hash : null;
}

export default function MiscTabs({
  books,
  artworks,
}: {
  books: Book[];
  artworks: Artwork[];
}) {
  const hashTab = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const [picked, setPicked] = useState<TabId | null>(null);
  const tab: TabId = picked ?? hashTab ?? "bookshelf";

  const select = useCallback((id: TabId) => {
    setPicked(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Misc sections"
        className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px]"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              onClick={() => select(t.id)}
              className={`py-1.5 transition-colors ${
                active
                  ? "text-accent underline decoration-accent decoration-1 underline-offset-[6px]"
                  : "text-muted hover:text-text"
              }`}
            >
              <span className={active ? "" : "text-faint"}>[</span>
              {t.label}
              <span className={active ? "" : "text-faint"}>]</span>
            </button>
          );
        })}
      </div>

      <div className="mt-9">
        {TABS.map((t) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            hidden={tab !== t.id}
          >
            <h2
              className={
                t.showHeading
                  ? "mb-5 text-[22px] font-semibold tracking-[-0.026em] sm:text-[26px]"
                  : "sr-only"
              }
            >
              {t.heading}
            </h2>
            {t.id === "bookshelf" ? <Bookshelf books={books} /> : null}
            {t.id === "art-wall" ? <ArtWall artworks={artworks} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
