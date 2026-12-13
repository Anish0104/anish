"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CompanionSprite from "./CompanionSprite";
import { unlockBadge } from "@/lib/companion-fun";

const GAME_MS = 20000;
const BEST_KEY = "mini-anish-cricket-best";
/** Where the bat meets the ball, in px from the left of the field. */
const HIT_X = 132;
const STUMPS_X = 64;

type Outcome = { runs: number; label: string };

function judge(distance: number): Outcome {
  if (distance < 14) return { runs: 6, label: "SIX!" };
  if (distance < 28) return { runs: 4, label: "FOUR!" };
  if (distance < 44) return { runs: 2, label: "2 runs" };
  if (distance < 64) return { runs: 1, label: "1 run" };
  return { runs: 0, label: "Missed!" };
}

/**
 * A 20-second batting game. Balls come in from the right; press Space, click
 * or tap to swing. Timing decides the runs. Opens as a modal dialog, which
 * also pauses the roaming companion while it is up.
 */
export default function CricketGame({ onClose }: { onClose: () => void }) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<"ready" | "playing" | "over">("ready");
  const [runs, setRuns] = useState(0);
  const [balls, setBalls] = useState(0);
  const [left, setLeft] = useState(GAME_MS);
  const [frame, setFrame] = useState(0);
  const [callout, setCallout] = useState<string | null>(null);
  // Only ever rendered in the browser, after a click or key press.
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) ?? 0);
    } catch {
      return 0;
    }
  });

  const ball = useRef({ x: 0, speed: 0, active: false, flying: false, flyT: 0, flyFromX: 0 });
  const swinging = useRef(false);
  const runsRef = useRef(0);
  const calloutTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const shout = useCallback((text: string) => {
    setCallout(text);
    window.clearTimeout(calloutTimer.current);
    calloutTimer.current = window.setTimeout(() => setCallout(null), 900);
  }, []);

  const bowl = useCallback(() => {
    const width = fieldRef.current?.clientWidth ?? 560;
    ball.current = {
      x: width - 24,
      // Pixels per second; a little faster as the game goes on.
      speed: 330 + Math.random() * 160,
      active: true,
      flying: false,
      flyT: 0,
      flyFromX: 0,
    };
    setBalls((n) => n + 1);
  }, []);

  const swing = useCallback(() => {
    if (phase !== "playing" || swinging.current) return;
    swinging.current = true;
    setFrame(1);
    window.setTimeout(() => setFrame(2), 70);
    window.setTimeout(() => {
      setFrame(3);
      const b = ball.current;
      if (b.active && !b.flying) {
        const result = judge(Math.abs(b.x - HIT_X));
        if (result.runs > 0) {
          b.flying = true;
          b.flyT = 0;
          b.flyFromX = b.x;
          runsRef.current += result.runs;
          setRuns(runsRef.current);
        }
        shout(result.label);
      }
    }, 140);
    window.setTimeout(() => {
      setFrame(0);
      swinging.current = false;
    }, 420);
  }, [phase, shout]);

  // The game loop: moves the ball, ends deliveries, counts down.
  useEffect(() => {
    if (phase !== "playing") return;
    let raf = 0;
    let last = performance.now();
    const start = last;
    let nextBowl = start + 500;
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const remaining = Math.max(0, GAME_MS - (now - start));
      setLeft(remaining);
      const b = ball.current;
      const node = ballRef.current;
      if (b.active && node) {
        if (b.flying) {
          b.flyT += dt;
          const x = b.flyFromX + b.flyT * 700;
          const y = -Math.sin(Math.min(1, b.flyT / 0.9) * Math.PI * 0.9) * 150;
          node.style.transform = `translate(${x}px, ${y}px)`;
          node.style.opacity = b.flyT > 0.85 ? "0" : "1";
          if (b.flyT > 0.9) {
            b.active = false;
            nextBowl = now + 450;
          }
        } else {
          b.x -= b.speed * dt;
          // A small bounce about two thirds of the way down the pitch.
          const width = fieldRef.current?.clientWidth ?? 560;
          const p = 1 - (b.x - STUMPS_X) / (width - 24 - STUMPS_X);
          const y = p < 0.62 ? -40 * (1 - (p / 0.62) ** 2) : -14 * Math.sin(((p - 0.62) / 0.38) * Math.PI);
          node.style.transform = `translate(${b.x}px, ${y}px)`;
          node.style.opacity = "1";
          if (b.x <= STUMPS_X) {
            b.active = false;
            shout("Dot ball");
            nextBowl = now + 500;
          }
        }
      } else if (node) {
        node.style.opacity = "0";
      }
      if (remaining <= 0) {
        setPhase("over");
        return;
      }
      if (!b.active && now >= nextBowl) bowl();
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [phase, bowl, shout]);

  // Final score: best and the badge.
  useEffect(() => {
    if (phase !== "over") return;
    if (runsRef.current >= 20) unlockBadge("cricketer");
    if (runsRef.current > best) {
      setBest(runsRef.current);
      try {
        localStorage.setItem(BEST_KEY, String(runsRef.current));
      } catch {
        // Not saved.
      }
    }
  }, [phase, best]);

  const start = () => {
    runsRef.current = 0;
    setRuns(0);
    setBalls(0);
    setLeft(GAME_MS);
    setFrame(0);
    setPhase("playing");
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key === " " || event.key === "Enter") {
      if ((event.target as HTMLElement).tagName === "BUTTON" && phase !== "playing") return;
      event.preventDefault();
      if (phase === "playing") swing();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cricket-title"
        className="relative w-full max-w-[640px] rounded-2xl border border-border bg-surface p-5 shadow-lift sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cricket-title" className="text-[18px] font-semibold">
              Bat with Mini Anish
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              Press Space, click or tap to swing. Time it as the ball reaches the bat.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-full border border-border px-3 py-1 font-mono text-[12px] text-muted hover:text-text"
          >
            Close
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between font-mono text-[13px] text-text">
          <span>
            Runs <strong className="text-[16px]">{runs}</strong>
          </span>
          <span className="text-muted">Balls {balls}</span>
          <span className="text-muted">{Math.ceil(left / 1000)}s</span>
        </div>

        <div
          ref={fieldRef}
          onPointerDown={() => (phase === "playing" ? swing() : undefined)}
          className="relative mt-3 h-[190px] select-none overflow-hidden rounded-xl border border-border"
          style={{ background: "linear-gradient(#bfe3ff 0%, #e6f4ff 52%, #6db35a 52%, #5aa24a 100%)", touchAction: "manipulation" }}
        >
          {/* pitch */}
          <div className="absolute bottom-[26px] left-0 right-0 h-[30px] bg-[#d8c18c]" />
          {/* stumps */}
          <div className="absolute bottom-[34px] flex gap-[3px]" style={{ left: STUMPS_X - 10 }}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="block h-[42px] w-[4px] rounded-sm bg-[#f3ead2] ring-1 ring-[#9b8a5e]" />
            ))}
          </div>
          {/* batsman */}
          <div className="absolute bottom-[30px]" style={{ left: 54 }}>
            <CompanionSprite state="cricket" height={112} preloadStates={["cricket"]} frameIndex={frame} />
          </div>
          {/* ball */}
          <div
            ref={ballRef}
            aria-hidden="true"
            className="absolute bottom-[44px] left-0 h-[12px] w-[12px] rounded-full bg-[#c8202f] opacity-0 shadow-[inset_-2px_-2px_0_rgba(0,0,0,.25)]"
          />
          {callout ? (
            <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-surface px-3 py-1 font-mono text-[14px] font-semibold text-text shadow-card">
              {callout}
            </span>
          ) : null}
          {phase !== "playing" ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface/75 text-center">
              {phase === "over" ? (
                <>
                  <p className="text-[18px] font-semibold text-text">
                    {runs} {runs === 1 ? "run" : "runs"} off {balls} {balls === 1 ? "ball" : "balls"}
                  </p>
                  <p className="font-mono text-[12px] text-muted">Best: {Math.max(best, runs)}</p>
                  {runs >= 20 ? <p className="text-[13px] text-accent">Badge unlocked: Cricketer 🏏</p> : null}
                </>
              ) : (
                <p className="text-[14px] text-text-soft">20 seconds. As many runs as you can.</p>
              )}
              <button
                type="button"
                onClick={start}
                className="mt-1 rounded-full bg-text px-5 py-2 font-mono text-[12.5px] text-bg"
              >
                {phase === "over" ? "Play again" : "Start"}
              </button>
            </div>
          ) : null}
        </div>
        {phase === "playing" ? (
          <button
            type="button"
            onClick={swing}
            className="mt-3 w-full rounded-full border border-border py-2 font-mono text-[12.5px] text-text sm:hidden"
          >
            Swing
          </button>
        ) : null}
      </div>
    </div>
  );
}
