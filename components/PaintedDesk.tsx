"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { DESK_EVENT } from "@/lib/companion-fun";

/**
 * The painted desk in the hero. The painting is one image, so the clickable
 * objects are invisible links laid over it, positioned in percentages of the
 * picture so they stay on their objects at every size. Hovering one lights it
 * softly, shows a handwritten label and sends Mini Anish over.
 */

type Spot = {
  name: string;
  href: string;
  label: string;
  tag: string;
  /** left, top, width, height in % of the image */
  box: [number, number, number, number];
  tagAt: "above" | "below" | "left";
};

const SPOTS: Spot[] = [
  { name: "books", href: "/research", label: "Research", tag: "research", box: [1, 24, 25.6, 42.6], tagAt: "above" },
  { name: "laptop", href: "/projects", label: "Projects", tag: "projects", box: [37.5, 31.8, 26.5, 18.7], tagAt: "above" },
  { name: "poster", href: "/about", label: "About me", tag: "about me", box: [47.3, 5.2, 14.2, 20.8], tagAt: "below" },
  { name: "pen", href: "/write-ups", label: "Write-ups", tag: "write-ups", box: [37.2, 50.2, 27.5, 8], tagAt: "below" },
  { name: "can", href: "/misc", label: "Books and art", tag: "misc", box: [64.3, 42.6, 5, 11.1], tagAt: "below" },
  { name: "me", href: "/#contact", label: "Say hi", tag: "say hi", box: [70, 3, 29, 95], tagAt: "left" },
];

export default function PaintedDesk() {
  const router = useRouter();
  const timer = useRef(0);

  const point = (spot: Spot, el: HTMLElement) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const box = el.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent(DESK_EVENT, { detail: { name: spot.name, x: box.left + box.width / 2 } }));
    }, 350);
  };

  return (
    <div className="painted-desk">
      <Image
        src="/images/illustration/desk-painted.webp"
        alt="A painting of Anish at a wooden desk with a blue laptop, a mug that reads Good Code Better People, a Diet Coke, a stack of books under a plant, an open notebook and a sign that reads Always a work in progress."
        width={1200}
        height={907}
        priority
        sizes="(min-width: 1024px) 560px, 92vw"
        className="h-auto w-full select-none"
        draggable={false}
      />

      {/* evening and night: the lamp switches on and the laptop glows */}
      <span className="painted-lamp-glow" aria-hidden="true" />
      <span className="painted-lamp-bulb" aria-hidden="true" />
      <span className="painted-screen-glow" aria-hidden="true" />

      {SPOTS.map((spot) => (
        <a
          key={spot.name}
          href={spot.href}
          aria-label={spot.label}
          className={`painted-spot painted-spot-${spot.name}`}
          style={{
            left: `${spot.box[0]}%`,
            top: `${spot.box[1]}%`,
            width: `${spot.box[2]}%`,
            height: `${spot.box[3]}%`,
          }}
          onPointerEnter={(e) => e.pointerType !== "touch" && point(spot, e.currentTarget)}
          onPointerLeave={() => window.clearTimeout(timer.current)}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            router.push(spot.href);
          }}
        >
          <span className={`painted-tag painted-tag-${spot.tagAt}`} aria-hidden="true">
            {spot.tag}
          </span>
        </a>
      ))}
    </div>
  );
}
