"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ROC curve for the BEHRT blood-pressure model, drawn when it scrolls into
 * view. The per-threshold points aren't public, so this draws the binormal
 * curve (equal-variance) that has exactly the reported AUC, next to one for
 * the XGBoost baseline. It shows scale, not the model's exact curve, and the
 * caption says so.
 */

// Inverse standard normal CDF (Acklam's approximation) and the CDF itself.
function probit(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const lo = 0.02425;
  if (p < lo) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - lo) return -probit(1 - p);
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
function cdf(z: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const poly = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  const tail = (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) * poly;
  return z >= 0 ? 1 - tail : tail;
}
function rocPoints(auc: number) {
  const shift = Math.SQRT2 * probit(auc);
  const pts: [number, number][] = [[0, 0]];
  for (let i = 1; i < 60; i++) {
    const fpr = i / 60;
    pts.push([fpr, cdf(shift + probit(fpr))]);
  }
  pts.push([1, 1]);
  return pts;
}

const S = 220;
const P = 30;
const toPath = (pts: [number, number][]) =>
  pts.map(([f, t], i) => `${i ? "L" : "M"}${(P + f * (S - P - 8)).toFixed(1)},${(S - P - t * (S - P - 8)).toFixed(1)}`).join("");

const MODEL = { label: "BEHRT", auc: 0.728 };
const BASE = { label: "XGBoost baseline", auc: 0.701 };

export default function RocCurve() {
  const ref = useRef<HTMLElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="mt-6 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[15px] font-semibold text-text">ROC, test set</span>
        <button
          type="button"
          onClick={() => {
            setDrawn(false);
            window.setTimeout(() => setDrawn(true), 60);
          }}
          className="font-mono text-[11px] text-accent hover:underline"
        >
          draw again
        </button>
      </figcaption>
      <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-center">
        <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[260px] shrink-0" role="img" aria-label="ROC curves: BEHRT AUC 0.728, XGBoost baseline about 0.701, chance 0.5.">
          <rect x={P} y={8} width={S - P - 8} height={S - P - 8} fill="none" stroke="var(--border)" />
          <line x1={P} y1={S - P} x2={S - 8} y2={8} stroke="var(--faint)" strokeDasharray="3 4" />
          <path
            d={toPath(rocPoints(BASE.auc))}
            fill="none"
            stroke="var(--faint)"
            strokeWidth="1.8"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={drawn ? 0 : 1}
            style={{ transition: "stroke-dashoffset 1.6s ease-out" }}
          />
          <path
            d={toPath(rocPoints(MODEL.auc))}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.4"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={drawn ? 0 : 1}
            style={{ transition: "stroke-dashoffset 1.6s ease-out 0.25s" }}
          />
          <text x={P + (S - P - 8) / 2} y={S - 8} textAnchor="middle" fontSize="10" fill="var(--faint)" fontFamily="var(--font-mono)">
            false positive rate
          </text>
          <text x={10} y={8 + (S - P - 8) / 2} textAnchor="middle" fontSize="10" fill="var(--faint)" fontFamily="var(--font-mono)" transform={`rotate(-90 10 ${8 + (S - P - 8) / 2})`}>
            true positive rate
          </text>
        </svg>
        <div className="space-y-2.5 text-[13.5px] text-text-soft">
          <p className="flex items-center gap-2">
            <span className="h-0.5 w-5 rounded bg-accent" aria-hidden="true" />
            {MODEL.label}: AUC-ROC <strong className="font-mono text-text">0.728</strong>, AUC-PR{" "}
            <strong className="font-mono text-text">0.846</strong>
          </p>
          <p className="flex items-center gap-2">
            <span className="h-0.5 w-5 rounded bg-faint" aria-hidden="true" />
            {BASE.label}: about 2.7 points lower
          </p>
          <p className="flex items-center gap-2">
            <span className="w-5 border-t border-dashed border-faint" aria-hidden="true" />
            chance
          </p>
          <p className="pt-1 text-[12.5px] leading-[1.55] text-muted">
            Drawn as the smooth curve that has each model&rsquo;s AUC, for scale. The model&rsquo;s exact curve will be in
            the manuscript.
          </p>
        </div>
      </div>
    </figure>
  );
}
