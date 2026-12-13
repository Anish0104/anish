"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A drawn arrow cursor. Over anything clickable it turns the accent colour,
 * grows a little and tilts. Elements can ask for a small label that trails
 * the arrow, either with `data-cursor="label"` or by default (PDFs and
 * write-ups read, external links open). Mouse and trackpad only: touch
 * screens keep their normal behaviour, and text fields keep the text caret.
 */

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor]';
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

function labelFor(target: Element | null): string {
  if (!target) return "";
  const tagged = target.closest<HTMLElement>("[data-cursor]");
  if (tagged) return tagged.dataset.cursor ?? "";
  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (!link) return "";
  const href = link.getAttribute("href") ?? "";
  if (href.endsWith(".pdf") || href.startsWith("/write-ups/")) return "read";
  if (link.target === "_blank" || /^https?:/.test(href)) return "open";
  return "";
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const arrowRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let visible = false;
    let hot = false;
    let pressed = false;
    let label = "";
    let raf = 0;

    const paint = () => {
      const svg = svgRef.current;
      const text = textRef.current;
      if (!svg || !text) return;
      const scale = (hot ? 1.12 : 1) * (pressed ? 0.88 : 1);
      svg.style.scale = String(scale);
      svg.style.rotate = hot && !reduce ? "-8deg" : "0deg";
      svg.dataset.hot = hot ? "true" : "false";
      if (label) text.textContent = label;
      text.dataset.on = label ? "true" : "false";
    };

    const setVisible = (on: boolean) => {
      visible = on;
      if (layerRef.current) layerRef.current.style.opacity = on ? "1" : "0";
    };

    const tick = () => {
      const k = reduce ? 1 : 0.2;
      trail.x += (pos.x + 18 - trail.x) * k;
      trail.y += (pos.y + 22 - trail.y) * k;
      if (arrowRef.current) arrowRef.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`;
      if (labelRef.current) labelRef.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target instanceof Element ? e.target : null;
      const inText = !!target?.closest(TEXT_FIELD);
      if (visible === inText) setVisible(!inText);
      const nextHot = !!target?.closest(INTERACTIVE);
      const nextLabel = labelFor(target);
      if (nextHot !== hot || nextLabel !== label) {
        hot = nextHot;
        label = nextLabel;
        paint();
      }
    };
    const onDown = () => { pressed = true; paint(); };
    const onUp = () => { pressed = false; paint(); };
    // Leaving the window, or moving into an embedded demo, hides the arrow.
    const onOut = (e: MouseEvent) => { if (!e.relatedTarget) setVisible(false); };
    const onBlur = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseout", onOut);
    window.addEventListener("blur", onBlur);
    raf = requestAnimationFrame(tick);
    paint();

    return () => {
      root.classList.remove("has-cursor");
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("blur", onBlur);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed inset-0 z-[10000] opacity-0 transition-opacity duration-200"
    >
      <div ref={labelRef} className="absolute left-0 top-0 will-change-transform">
        <span ref={textRef} data-on="false" className="custom-cursor-label" />
      </div>
      <div ref={arrowRef} className="absolute left-0 top-0 will-change-transform">
        <svg ref={svgRef} width="28" height="28" viewBox="0 0 28 28" data-hot="false" className="custom-cursor-arrow">
          <path d="M2 2L21 12.5L10 15.5L5 22Z" className="custom-cursor-outline" strokeWidth="5" strokeLinejoin="round" />
          <path d="M2 2L21 12.5L10 15.5L5 22Z" className="custom-cursor-fill" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
