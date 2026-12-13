"use client";

import { useEffect } from "react";
import { daypartFor, isLateNight } from "@/lib/companion-fun";

/** Keeps data-daypart on <html> current if the tab stays open across hours. */
export default function DayPart() {
  useEffect(() => {
    const apply = () => {
      const hour = new Date().getHours();
      const root = document.documentElement;
      root.setAttribute("data-daypart", daypartFor(hour));
      if (isLateNight(hour)) root.setAttribute("data-late", "true");
      else root.removeAttribute("data-late");
    };
    apply();
    const timer = window.setInterval(apply, 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}
