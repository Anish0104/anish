"use client";

import { useEffect, useRef, useState } from "react";
import CricketGame from "./CricketGame";
import { email } from "@/data/profile";
import { BADGES, BADGE_EVENT, GAME_EVENT, unlockedBadges, type BadgeId } from "@/lib/companion-fun";

/**
 * Footer badge tray, the unlock toast, and the cricket game. The game opens
 * from the tray, from a GAME_EVENT, or with the C key anywhere on the site.
 */
export default function Badges() {
  const [ready, setReady] = useState(false);
  const [have, setHave] = useState<BadgeId[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setHave(unlockedBadges());
      setReady(true);
    });
    const onBadge = (event: Event) => {
      const { id, all } = (event as CustomEvent<{ id: BadgeId; all: boolean }>).detail;
      setHave(unlockedBadges());
      const badge = BADGES.find((b) => b.id === id);
      setToast(all ? "🏆 Every badge found! Open Badges in the footer." : `🏅 Badge unlocked: ${badge?.name ?? id}`);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(null), 3600);
    };
    const onGame = () => setPlaying(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "c" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      setPlaying(true);
    };
    window.addEventListener(BADGE_EVENT, onBadge);
    window.addEventListener(GAME_EVENT, onGame);
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener(BADGE_EVENT, onBadge);
      window.removeEventListener(GAME_EVENT, onGame);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close the tray on an outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  if (!ready) return null;
  const all = have.length === BADGES.length;

  return (
    <>
      <div ref={panelRef} className="relative">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-[13px] text-muted underline-offset-4 transition-colors hover:text-text hover:underline"
        >
          Badges {have.length}/{BADGES.length}
        </button>
        {open ? (
          <div className="absolute bottom-full right-0 z-50 mb-3 w-[290px] rounded-2xl border border-border bg-surface p-4 text-left shadow-lift">
            <p className="font-mono text-[11px] uppercase tracking-label text-muted">Mini Anish badges</p>
            <ul className="mt-3 space-y-2">
              {BADGES.map((badge) => {
                const got = have.includes(badge.id);
                return (
                  <li key={badge.id} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 text-[14px]">
                      {got ? "🏅" : "🔒"}
                    </span>
                    <span>
                      <span className={`block text-[13.5px] ${got ? "font-medium text-text" : "text-muted"}`}>
                        {got ? badge.name : "???"}
                      </span>
                      <span className="block text-[12px] text-faint">{badge.hint}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            {all ? (
              <p className="mt-4 rounded-xl bg-accent-soft p-3 text-[13px] leading-snug text-text">
                You found everything. Thanks for exploring this far. If you&rsquo;re hiring, I&rsquo;d love to hear from
                you:{" "}
                <a href={`mailto:${email}`} className="link-underline text-accent">
                  {email}
                </a>
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setPlaying(true);
              }}
              className="mt-4 w-full rounded-full border border-border py-1.5 font-mono text-[12px] text-text hover:border-border-strong"
            >
              Play cricket (C)
            </button>
          </div>
        ) : null}
      </div>
      {toast ? (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-text px-4 py-2 text-[13px] font-medium text-bg shadow-lift"
        >
          {toast}
        </div>
      ) : null}
      {playing ? <CricketGame onClose={() => setPlaying(false)} /> : null}
    </>
  );
}
