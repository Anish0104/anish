"use client";

import { useEffect, useState } from "react";
import { HIDDEN_EVENT, readHidden, writeHidden } from "@/lib/companion-fun";

/** Footer switch for visitors who would rather not have him around. */
export default function CompanionToggle() {
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setHidden(readHidden());
      setReady(true);
    });
    const onChange = (event: Event) => setHidden(Boolean((event as CustomEvent<boolean>).detail));
    window.addEventListener(HIDDEN_EVENT, onChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener(HIDDEN_EVENT, onChange);
    };
  }, []);

  if (!ready) return null;
  return (
    <button
      type="button"
      onClick={() => writeHidden(!hidden)}
      className="text-[13px] text-muted underline-offset-4 transition-colors hover:text-text hover:underline"
    >
      {hidden ? "Show Mini Anish" : "Hide Mini Anish"}
    </button>
  );
}
