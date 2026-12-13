"use client";

import { useMemo, useRef, useState } from "react";

/**
 * A live adaptive conformal inference (ACI) simulation, run in the browser.
 *
 * Synthetic series: y_t = 2·sin(t/12) + noise, where the noise standard
 * deviation jumps from 1 to 3 at the regime shift. The point forecast is
 * the true mean, so every miss comes from the interval width.
 *
 * Split conformal fixes its 90% quantile on the first 100 steps. ACI
 * (Gibbs & Candès, 2021) updates its miscoverage level after every step,
 * α ← α + γ(α_target − err), and reads its quantile from all scores so far.
 * When α drops to 0 or below the interval is infinite.
 *
 * This illustrates the mechanism only. The numbers measured on real data are
 * the report's, quoted under the chart.
 */

const T = 320;
const CAL = 100;
const TARGET = 0.1;
const WINDOW = 25;
const STEPS = [
  { label: "small", gamma: 0.005 },
  { label: "medium", gamma: 0.015 },
  { label: "large", gamma: 0.04 },
];

function normals(n: number, seed: number) {
  let a = seed >>> 0;
  const rand = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const u = Math.max(rand(), 1e-12);
    const v = rand();
    out.push(Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v));
  }
  return out;
}

function quantile(sorted: number[], level: number) {
  if (level >= 1) return Infinity;
  if (level <= 0) return 0;
  const k = Math.min(sorted.length - 1, Math.ceil(level * (sorted.length + 1)) - 1);
  return sorted[Math.max(0, k)];
}

const NOISE = normals(T, 42);

function simulate(shift: number, gamma: number) {
  const scores = NOISE.map((z, t) => Math.abs(z * (t < shift ? 1 : 3)));
  const cal = scores.slice(0, CAL).slice().sort((x, y) => x - y);
  const qSplit = quantile(cal, 1 - TARGET);

  const splitHit: number[] = [];
  const aciHit: number[] = [];
  const aciInf: boolean[] = [];
  let alpha = TARGET;
  for (let t = CAL; t < T; t++) {
    splitHit.push(scores[t] <= qSplit ? 1 : 0);
    const recent = scores.slice(0, t).sort((x, y) => x - y);
    const infinite = alpha <= 0;
    const q = infinite ? Infinity : quantile(recent, 1 - alpha);
    const covered = scores[t] <= q;
    aciHit.push(covered ? 1 : 0);
    aciInf.push(infinite);
    alpha = alpha + gamma * (TARGET - (covered ? 0 : 1));
  }

  const rolling = (hits: number[]) =>
    hits.map((_, i) => {
      const from = Math.max(0, i - WINDOW + 1);
      const slice = hits.slice(from, i + 1);
      return slice.reduce((s, h) => s + h, 0) / slice.length;
    });

  const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / Math.max(1, xs.length);
  const after = shift - CAL;
  const settled = Math.min(T - 1 - CAL, after + 15);
  const aci = rolling(aciHit);
  // Steps until rolling coverage is back within 5 points of the target.
  // Measured from the shift, but only once coverage has actually dipped below that band.
  let recovery: number | null = null;
  let dipped = false;
  for (let i = after; i < aci.length; i++) {
    const near = aci[i] >= 1 - TARGET - 0.05;
    if (!near) dipped = true;
    else if (dipped) {
      recovery = i - after;
      break;
    }
  }
  if (!dipped) recovery = 0;

  return {
    split: rolling(splitHit),
    aci,
    splitAfter: mean(splitHit.slice(settled)),
    aciAfter: mean(aciHit.slice(settled)),
    infiniteShare: mean(aciInf.slice(after).map((b) => (b ? 1 : 0))),
    recovery,
  };
}

const W = 640;
const H = 230;
const PAD = { l: 38, r: 12, t: 14, b: 28 };
const yMin = 0.3;
const x = (t: number) => PAD.l + ((t - CAL) / (T - 1 - CAL)) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - (v - yMin) / (1 - yMin)) * (H - PAD.t - PAD.b);
const path = (vals: number[]) =>
  vals.map((v, i) => `${i ? "L" : "M"}${x(CAL + i).toFixed(1)},${y(Math.max(yMin, v)).toFixed(1)}`).join("");

const pct = (v: number) => `${Math.round(v * 100)}%`;

export default function AciSimulator({ compact = false }: { compact?: boolean }) {
  const [shift, setShift] = useState(190);
  const [step, setStep] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const sim = useMemo(() => simulate(shift, STEPS[step].gamma), [shift, step]);

  const fromPointer = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const px = ((clientX - box.left) / box.width) * W;
    const t = CAL + ((px - PAD.l) / (W - PAD.l - PAD.r)) * (T - 1 - CAL);
    // Snaps to steps of 10: the readouts were checked at every one of these positions.
    setShift(Math.round(Math.min(280, Math.max(130, t)) / 10) * 10);
  };

  return (
    <figure className={`rounded-2xl border border-border bg-surface p-4 sm:p-5 ${compact ? "" : "mt-6"}`}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[15px] font-semibold text-text">Drag the regime shift</span>
        <span className="font-mono text-[11px] text-muted">rolling coverage, target 90%</span>
      </figcaption>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full touch-none select-none"
        role="img"
        aria-label={`Rolling coverage over time. After the shift, split conformal covers ${pct(sim.splitAfter)} and adaptive conformal ${pct(sim.aciAfter)}.`}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as Element).setPointerCapture?.(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {[0.4, 0.6, 0.8, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeWidth="1" />
            <text x={PAD.l - 6} y={y(v) + 3.5} textAnchor="end" fontSize="10" fill="var(--faint)" fontFamily="var(--font-mono)">
              {pct(v)}
            </text>
          </g>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0.9)} y2={y(0.9)} stroke="var(--text)" strokeOpacity="0.45" strokeDasharray="4 4" />
        <text x={W - PAD.r} y={y(0.9) - 5} textAnchor="end" fontSize="10" fill="var(--muted)" fontFamily="var(--font-mono)">
          target
        </text>

        <rect x={x(shift)} y={PAD.t} width={x(T - 1) - x(shift)} height={H - PAD.t - PAD.b} fill="var(--accent)" opacity="0.05" />
        <path d={path(sim.split)} fill="none" stroke="var(--faint)" strokeWidth="2" strokeLinejoin="round" />
        <path d={path(sim.aci)} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinejoin="round" />

        <g className="cursor-ew-resize">
          <line x1={x(shift)} x2={x(shift)} y1={PAD.t} y2={H - PAD.b} stroke="var(--text)" strokeWidth="1.5" />
          <rect x={x(shift) - 26} y={H - PAD.b + 4} width="52" height="18" rx="9" fill="var(--text)" />
          <text x={x(shift)} y={H - PAD.b + 16.5} textAnchor="middle" fontSize="10" fill="var(--bg)" fontFamily="var(--font-mono)">
            ◂ shift ▸
          </text>
        </g>
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
        <span className="inline-flex items-center gap-2 text-text-soft">
          <span className="h-0.5 w-5 rounded bg-faint" aria-hidden="true" /> Split conformal{" "}
          <strong className="font-mono text-text">{pct(sim.splitAfter)}</strong>
        </span>
        <span className="inline-flex items-center gap-2 text-text-soft">
          <span className="h-0.5 w-5 rounded bg-accent" aria-hidden="true" /> Adaptive (ACI){" "}
          <strong className="font-mono text-text">{pct(sim.aciAfter)}</strong>
        </span>
        <span className="text-muted">
          ACI back near target in{" "}
          <strong className="font-mono text-text">{sim.recovery === null ? "—" : `${sim.recovery} steps`}</strong>
        </span>
        <span className="text-muted">
          infinite intervals: <strong className="font-mono text-text">{pct(sim.infiniteShare)}</strong>
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <label className="flex items-center gap-2 font-mono text-[11.5px] text-muted">
          shift at step
          <input
            type="range"
            min={130}
            max={280}
            step={10}
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="w-28 accent-[var(--accent)]"
          />
        </label>
        <div className="flex items-center gap-1.5 font-mono text-[11.5px] text-muted" role="radiogroup" aria-label="ACI step size">
          step size
          {STEPS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="radio"
              aria-checked={step === i}
              onClick={() => setStep(i)}
              className={`rounded-full border px-2.5 py-0.5 transition-colors ${
                step === i ? "border-accent bg-accent text-white dark:text-[#15161a]" : "border-border text-text-soft hover:border-border-strong"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-[12.5px] leading-[1.55] text-muted">
        A live simulation on synthetic data, running in your browser: the noise level jumps at the shift. Switch the step size:
        a larger step recovers several times faster but hands out more infinite intervals. On real data, the report measured split conformal
        falling to 52% and 43% and never recovering, ACI returning to about 90%, and 41–51% infinite intervals at the larger
        step sizes.
      </p>
    </figure>
  );
}
