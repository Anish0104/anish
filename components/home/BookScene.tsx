/**
 * A painted backdrop for an open book on the home shelf, one scene per
 * project, drawn in SVG so it needs no image files. Each scene is a sky, a
 * light source, two or three brushed land layers and one motif that hints at
 * the project. The brush look comes from displacing flat shapes with noise.
 */

type Scene = {
  sky: [string, string, string];
  glow: { x: number; y: number; r: number; color: string };
  far: string;
  mid: string;
  near: string;
  motif: React.ReactNode;
  /** Moves the motif into the strip below the screenshot, beside the buttons. */
  motifAt?: string;
  stars?: boolean;
};

const STARS = Array.from({ length: 46 }, (_, i) => {
  // Fixed pseudo-random positions so server and client render the same sky.
  const x = (i * 97 + 31) % 400;
  const y = ((i * 53 + 17) % 300) + 8;
  const r = ((i * 7) % 3) * 0.5 + 0.7;
  return { x, y, r };
});

const SCENES: Record<string, Scene> = {
  // Margin: a campus at dusk, lamp-lit windows, a path of pages.
  margin: {
    sky: ["#5b3550", "#c06a5a", "#f2b27a"],
    glow: { x: 70, y: 470, r: 40, color: "#ffe3a6" },
    far: "#8a5266",
    mid: "#5e3445",
    near: "#3b2230",
    motifAt: "translate(70 118) scale(0.8)",
    motif: (
      <g>
        <rect x="236" y="430" width="112" height="70" fill="#2e1a26" />
        <polygon points="226,432 292,392 358,432" fill="#2e1a26" />
        <rect x="282" y="372" width="20" height="34" fill="#2e1a26" />
        {[248, 270, 314, 336].map((x) => (
          <rect key={x} x={x} y="448" width="10" height="16" rx="2" fill="#ffd27a" opacity="0.9" />
        ))}
        <rect x="286" y="470" width="14" height="30" rx="7" fill="#ffd27a" opacity="0.85" />
      </g>
    ),
  },
  // Cerevia: morning over a river, a small clinic with its light on.
  cerevia: {
    sky: ["#1f4f55", "#5f9a8e", "#e6d6a8"],
    glow: { x: 330, y: 470, r: 36, color: "#fff2c4" },
    far: "#4f7f74",
    mid: "#2f5d55",
    near: "#1c3d38",
    motifAt: "translate(-30 34)",
    motif: (
      <g>
        <path d="M0 560 Q140 520 230 556 T400 548 L400 600 L0 600 Z" fill="#8fc2bb" opacity="0.55" />
        <rect x="70" y="452" width="96" height="58" fill="#173430" />
        <polygon points="62,454 118,424 174,454" fill="#173430" />
        <rect x="111" y="466" width="14" height="30" rx="2" fill="#fff1c8" />
        <rect x="104" y="473" width="28" height="14" rx="2" fill="#fff1c8" />
      </g>
    ),
  },
  // Oxyflame: a round blue flame floating in orbit, the way flames burn in microgravity.
  oxyflame: {
    sky: ["#070b1f", "#18245a", "#3b3f86"],
    glow: { x: 330, y: 500, r: 48, color: "#7fb4ff" },
    far: "#252a63",
    mid: "#191c48",
    near: "#0e1030",
    stars: true,
    motif: (
      <g>
        <circle cx="330" cy="500" r="26" fill="#b9dcff" opacity="0.9" />
        <circle cx="330" cy="500" r="17" fill="#e9f5ff" />
        <circle cx="330" cy="500" r="8" fill="#ffd38a" opacity="0.8" />
        <path d="M-40 640 Q200 470 440 640 Z" fill="#2b3577" opacity="0.7" />
      </g>
    ),
  },
  // Agent evaluation: a pine forest at dusk with fireflies keeping score.
  "agent-evaluation-platform": {
    sky: ["#203a2c", "#4f7a55", "#d9c78a"],
    glow: { x: 330, y: 470, r: 34, color: "#fff0b8" },
    far: "#456d4c",
    mid: "#2b4a33",
    near: "#16291c",
    motif: (
      <g fill="#14261a">
        {[40, 92, 150, 300, 352].map((x, i) => (
          <polygon key={x} points={`${x},${560 - 70 - i * 6} ${x - 26},560 ${x + 26},560`} />
        ))}
        {[
          [210, 430], [240, 470], [180, 500], [320, 420], [270, 520], [120, 460], [360, 480],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill="#ffe98a" opacity="0.9" />
        ))}
      </g>
    ),
  },
  // Prism: light split by a prism on a hilltop at twilight.
  prism: {
    sky: ["#2a2346", "#6a4f86", "#e2a6a0"],
    glow: { x: 40, y: 490, r: 30, color: "#fff3d6" },
    far: "#6a5684",
    mid: "#43375e",
    near: "#261f3b",
    motifAt: "translate(0 70)",
    motif: (
      <g>
        <line x1="40" y1="420" x2="196" y2="430" stroke="#fff6e0" strokeWidth="5" opacity="0.85" />
        {["#ff6b6b", "#ffb15c", "#ffe36b", "#7fd38a", "#6bb6ff", "#a88bff"].map((c, i) => (
          <line key={c} x1="214" y1="436" x2="400" y2={430 + i * 14} stroke={c} strokeWidth="6" opacity="0.8" />
        ))}
        <polygon points="214,396 186,452 242,452" fill="#e8e4ff" opacity="0.9" stroke="#ffffff" strokeWidth="2" />
      </g>
    ),
  },
  // Semantic search: a lighthouse sweeping a night sea.
  "semantic-search": {
    sky: ["#0d1b3a", "#24457a", "#6f8fbf"],
    glow: { x: 330, y: 480, r: 26, color: "#f4f0d8" },
    far: "#2f4f80",
    mid: "#1d3560",
    near: "#10213f",
    stars: true,
    motifAt: "translate(236 178) scale(0.7)",
    motif: (
      <g>
        <path d="M-400 540 L400 540 L400 700 L-400 700 Z" fill="#1a3a6a" opacity="0.8" />
        <polygon points="104,396 -300,290 -300,500" fill="#fff4c2" opacity="0.22" />
        <polygon points="92,540 100,410 116,410 124,540" fill="#e9e3d2" />
        <rect x="98" y="436" width="22" height="10" fill="#b8443c" />
        <rect x="96" y="398" width="24" height="14" rx="2" fill="#ffe7a0" />
        <polygon points="94,398 108,382 122,398" fill="#b8443c" />
      </g>
    ),
  },
};

const FALLBACK: Scene = {
  sky: ["#3b3350", "#7a6a8c", "#d9b8a0"],
  glow: { x: 200, y: 380, r: 48, color: "#ffeec4" },
  far: "#6b5d7c",
  mid: "#463c58",
  near: "#2a2338",
  motif: null,
};

export default function BookScene({ slug }: { slug: string }) {
  const s = SCENES[slug] ?? FALLBACK;
  const id = `scene-${slug}`;
  return (
    <svg
      className="book-scene"
      viewBox="0 0 400 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.sky[0]} />
          <stop offset="0.55" stopColor={s.sky[1]} />
          <stop offset="1" stopColor={s.sky[2]} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={s.glow.color} stopOpacity="0.95" />
          <stop offset="0.35" stopColor={s.glow.color} stopOpacity="0.55" />
          <stop offset="1" stopColor={s.glow.color} stopOpacity="0" />
        </radialGradient>
        {/* Brush edges: wobble flat shapes with noise, then soften slightly. */}
        <filter id={`${id}-brush`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="16" />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id={`${id}-soft`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="2" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
        <filter id={`${id}-wash`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.16 0" />
        </filter>
      </defs>

      <rect width="400" height="640" fill={`url(#${id}-sky)`} />
      <rect width="400" height="640" filter={`url(#${id}-wash)`} />
      {s.stars
        ? STARS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff" opacity="0.7" />)
        : null}
      <circle cx={s.glow.x} cy={s.glow.y} r={s.glow.r * 2.6} fill={`url(#${id}-glow)`} />
      <circle cx={s.glow.x} cy={s.glow.y} r={s.glow.r * 0.55} fill={s.glow.color} opacity="0.9" />

      <g filter={`url(#${id}-brush)`}>
        <path d="M-20 470 Q60 420 140 450 T300 430 T420 455 L420 660 L-20 660 Z" fill={s.far} />
        <path d="M-20 520 Q90 480 180 505 T420 500 L420 660 L-20 660 Z" fill={s.mid} />
      </g>
      <g filter={`url(#${id}-soft)`} transform={s.motifAt}>
        {s.motif}
      </g>
      <g filter={`url(#${id}-brush)`}>
        <path d="M-20 580 Q120 548 230 572 T420 566 L420 660 L-20 660 Z" fill={s.near} />
      </g>
    </svg>
  );
}
