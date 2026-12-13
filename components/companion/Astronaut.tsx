"use client";

import { useState } from "react";

const FACTS = [
  "In microgravity, a candle flame burns round and blue.",
  "No convection up here, so flames feed on oxygen by diffusion.",
  "Oxyflame maps NASA's combustion experiments. Take a look!",
];

/**
 * A small astronaut drifting around the Oxyflame page. Original artwork, no
 * agency logos. Click it for a fact. Holds still for reduced motion.
 */
export default function Astronaut({ reducedMotion }: { reducedMotion: boolean }) {
  const [fact, setFact] = useState<string | null>(null);

  return (
    <div
      className="pointer-events-none fixed z-30"
      style={{
        right: "6vw",
        top: "22vh",
        animation: reducedMotion ? undefined : "mini-astronaut-drift 26s ease-in-out infinite",
      }}
    >
      <style>{`
        @keyframes mini-astronaut-drift {
          0%   { transform: translate(0, 0) rotate(-8deg); }
          25%  { transform: translate(-18vw, 8vh) rotate(10deg); }
          50%  { transform: translate(-34vw, -4vh) rotate(-14deg); }
          75%  { transform: translate(-12vw, 14vh) rotate(6deg); }
          100% { transform: translate(0, 0) rotate(-8deg); }
        }
      `}</style>
      <button
        type="button"
        aria-label="Astronaut: click for a space fact"
        onClick={() => {
          setFact((current) => FACTS[(FACTS.indexOf(current ?? "") + 1) % FACTS.length]);
          window.setTimeout(() => setFact(null), 3800);
        }}
        className="pointer-events-auto relative block cursor-pointer select-none"
      >
        {fact ? (
          <span className="absolute bottom-full right-0 mb-2 w-[220px] rounded-2xl bg-surface px-3 py-2 text-left text-[11.5px] font-medium leading-snug text-text shadow-card ring-1 ring-border">
            {fact}
          </span>
        ) : null}
        <svg width="64" height="78" viewBox="0 0 100 122" aria-hidden="true">
          {/* tether */}
          <path d="M18 92 Q-6 108 6 122" fill="none" stroke="#9aa0aa" strokeWidth="3" strokeDasharray="5 4" />
          {/* backpack */}
          <rect x="14" y="40" width="72" height="56" rx="12" fill="#c9ced6" stroke="#6b7280" strokeWidth="3" />
          {/* body */}
          <rect x="24" y="46" width="52" height="50" rx="16" fill="#f4f5f7" stroke="#6b7280" strokeWidth="3" />
          <rect x="38" y="62" width="24" height="14" rx="3" fill="#d9413a" opacity="0.85" />
          <circle cx="44" cy="69" r="2.5" fill="#fff" />
          <circle cx="54" cy="69" r="2.5" fill="#f5c542" />
          {/* arms */}
          <rect x="6" y="52" width="22" height="13" rx="6.5" fill="#f4f5f7" stroke="#6b7280" strokeWidth="3" transform="rotate(-28 17 58)" />
          <rect x="72" y="52" width="22" height="13" rx="6.5" fill="#f4f5f7" stroke="#6b7280" strokeWidth="3" transform="rotate(32 83 58)" />
          {/* legs */}
          <rect x="30" y="90" width="15" height="24" rx="7" fill="#f4f5f7" stroke="#6b7280" strokeWidth="3" />
          <rect x="55" y="90" width="15" height="24" rx="7" fill="#f4f5f7" stroke="#6b7280" strokeWidth="3" transform="rotate(14 62 102)" />
          {/* helmet */}
          <circle cx="50" cy="30" r="27" fill="#f4f5f7" stroke="#6b7280" strokeWidth="3" />
          <ellipse cx="50" cy="31" rx="19" ry="15" fill="#e9b949" />
          <ellipse cx="43" cy="25" rx="6" ry="3.5" fill="#fff6d6" opacity="0.9" />
        </svg>
      </button>
    </div>
  );
}
