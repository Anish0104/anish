"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import DeskIllustration from "./DeskIllustration";
import { DESK_EVENT } from "@/lib/companion-fun";

/**
 * The home-page desk, where every object is a link. The links are plain
 * <a href> inside the SVG so they work without JavaScript; this wrapper adds
 * client-side navigation and tells Mini Anish which object is being pointed at.
 */
export default function DeskMenu({
  className,
  canImage,
  previews,
}: {
  className?: string;
  canImage: string | null;
  previews: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let timer = 0;
    let last = "";

    const onOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const obj = (event.target as Element).closest<SVGAElement>("[data-desk]");
      if (!obj) return;
      const name = obj.dataset.desk ?? "";
      if (name === last) return;
      last = name;
      window.clearTimeout(timer);
      // Only after a short pause, so sweeping across the desk doesn't send him running.
      timer = window.setTimeout(() => {
        const box = obj.getBoundingClientRect();
        window.dispatchEvent(
          new CustomEvent(DESK_EVENT, { detail: { name, x: box.left + box.width / 2 } })
        );
      }, 350);
    };
    const onLeave = () => {
      last = "";
      window.clearTimeout(timer);
    };
    const onClick = (event: MouseEvent) => {
      const obj = (event.target as Element).closest<SVGAElement>("[data-desk]");
      if (!obj || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      const href = obj.getAttribute("href");
      if (!href) return;
      event.preventDefault();
      router.push(href);
    };

    root.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(timer);
      root.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("click", onClick);
    };
  }, [router]);

  return (
    <div ref={ref}>
      <DeskIllustration className={className} canImage={canImage} interactive previews={previews} />
    </div>
  );
}
