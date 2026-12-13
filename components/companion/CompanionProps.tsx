"use client";

import { spriteCanvas } from "@/data/companion";

export type PropKind = "umbrella" | "sunhat" | "flashlight" | "resume" | "envelope" | "surfboard";

/**
 * Small props drawn over Mini Anish, in the sprite's own 320x372 canvas
 * coordinates so they sit on his head and hands at any display size. Mirrored
 * with him, so a held prop stays in the same hand when he turns around.
 */
export default function CompanionProps({
  kinds,
  width,
  height,
  facing,
}: {
  kinds: PropKind[];
  width: number;
  height: number;
  facing: 1 | -1;
}) {
  if (kinds.length === 0) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${spriteCanvas.width} ${spriteCanvas.height}`}
      width={width}
      height={height}
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      style={{ transform: facing === -1 ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <linearGradient id="mini-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff6b0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff6b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {kinds.includes("surfboard") ? (
        <g transform="rotate(-8 160 366)">
          <ellipse cx="160" cy="366" rx="185" ry="17" fill="#f4a63a" stroke="#7a4a12" strokeWidth="5" />
          <rect x="40" y="362" width="240" height="7" rx="3" fill="#2f7fd0" />
        </g>
      ) : null}
      {kinds.includes("umbrella") ? (
        <g>
          <line x1="262" y1="40" x2="262" y2="270" stroke="#3a3a3a" strokeWidth="7" strokeLinecap="round" />
          <path d="M262 270 q0 22 -20 22" fill="none" stroke="#3a3a3a" strokeWidth="7" strokeLinecap="round" />
          <path
            d="M20 45 Q160 -120 300 45 Q265 25 230 45 Q195 25 160 45 Q125 25 90 45 Q55 25 20 45 Z"
            fill="#2f6fd6"
            stroke="#1d4a96"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M160 -38 L160 45" stroke="#1d4a96" strokeWidth="4" />
          <circle cx="160" cy="-42" r="7" fill="#1d4a96" />
        </g>
      ) : null}
      {kinds.includes("sunhat") ? (
        <g transform="translate(0 24)">
          <ellipse cx="160" cy="78" rx="140" ry="24" fill="#f3d27a" stroke="#a8812c" strokeWidth="5" />
          <path d="M92 76 Q96 4 160 4 Q224 4 228 76 Z" fill="#f3d27a" stroke="#a8812c" strokeWidth="5" />
          <rect x="94" y="56" width="132" height="16" rx="5" fill="#d9413a" />
        </g>
      ) : null}
      {kinds.includes("flashlight") ? (
        <g>
          <polygon points="268,262 560,170 560,360" fill="url(#mini-beam)" />
          <rect x="206" y="252" width="62" height="22" rx="6" fill="#4b4f57" stroke="#22252b" strokeWidth="4" />
          <rect x="262" y="246" width="14" height="34" rx="4" fill="#f5d547" stroke="#22252b" strokeWidth="4" />
        </g>
      ) : null}
      {kinds.includes("resume") ? (
        <g transform="rotate(-14 70 165)">
          <rect x="36" y="118" width="68" height="90" rx="4" fill="#ffffff" stroke="#30333a" strokeWidth="4" />
          <rect x="46" y="130" width="34" height="7" rx="2" fill="#30333a" />
          {[147, 159, 171, 183, 195].map((y) => (
            <rect key={y} x="46" y={y} width="48" height="4" rx="2" fill="#9aa0aa" />
          ))}
        </g>
      ) : null}
      {kinds.includes("envelope") ? (
        <g transform="rotate(-12 70 175)">
          <rect x="28" y="146" width="86" height="58" rx="5" fill="#ffffff" stroke="#30333a" strokeWidth="4" />
          <path d="M30 150 L71 182 L112 150" fill="none" stroke="#30333a" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="71" cy="182" r="7" fill="#d9413a" />
        </g>
      ) : null}
    </svg>
  );
}

/** A cricket ball that flies off from his bat, then disappears. */
export function launchBall(fromX: number, fromY: number, direction: 1 | -1) {
  const ball = document.createElement("div");
  ball.setAttribute("aria-hidden", "true");
  ball.style.cssText =
    "position:fixed;left:0;top:0;width:12px;height:12px;border-radius:50%;background:#c8202f;" +
    "box-shadow:inset -2px -2px 0 rgba(0,0,0,.25);z-index:10000;pointer-events:none;";
  document.body.appendChild(ball);
  const distance = window.innerWidth * 0.9;
  const frames: Keyframe[] = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = i / 20;
    const x = fromX + direction * distance * t;
    const y = fromY - Math.sin(t * Math.PI * 0.9) * window.innerHeight * 0.55 + t * 40;
    frames.push({ transform: `translate(${x}px, ${y}px) rotate(${t * 720}deg)`, opacity: t > 0.9 ? 0 : 1 });
  }
  const animation = ball.animate(frames, { duration: 1300, easing: "linear" });
  animation.onfinish = () => ball.remove();
  animation.oncancel = () => ball.remove();
}

/** A short burst of confetti from a point on screen. */
export function burstConfetti(fromX: number, fromY: number) {
  const colors = ["#2f6fd6", "#d9413a", "#f5c542", "#3bb273", "#9b59d0"];
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("div");
    piece.setAttribute("aria-hidden", "true");
    const size = 5 + Math.random() * 5;
    piece.style.cssText =
      `position:fixed;left:0;top:0;width:${size}px;height:${size * 0.6}px;` +
      `background:${colors[i % colors.length]};z-index:10000;pointer-events:none;border-radius:1px;`;
    document.body.appendChild(piece);
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const speed = 160 + Math.random() * 220;
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed;
    const animation = piece.animate(
      [
        { transform: `translate(${fromX}px, ${fromY}px) rotate(0deg)`, opacity: 1 },
        {
          transform: `translate(${fromX + dx}px, ${fromY + dy}px) rotate(${Math.random() * 360}deg)`,
          opacity: 1,
          offset: 0.45,
        },
        {
          transform: `translate(${fromX + dx * 1.3}px, ${fromY + dy + 260}px) rotate(${Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      { duration: 1500 + Math.random() * 500, easing: "cubic-bezier(.2,.6,.4,1)" }
    );
    animation.onfinish = () => piece.remove();
    animation.oncancel = () => piece.remove();
  }
}
