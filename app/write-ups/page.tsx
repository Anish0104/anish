import type { Metadata } from "next";
import Link from "next/link";
import { writeups } from "@/data/writeups";

export const metadata: Metadata = {
  title: "Write-ups",
  description: "Longer notes on how a few of my projects work, what went wrong, and what was measured.",
  alternates: { canonical: "/write-ups" },
};

export default function WriteupsPage() {
  return (
    <div className="mt-12 sm:mt-14">
      <h1 className="text-balance text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">
        Write-ups
      </h1>
      <p className="mt-4 max-w-[60ch] text-pretty text-[16.5px] leading-[1.65] text-text-soft sm:text-[18px]">
        Longer notes on how a few projects work, what went wrong, and what was measured.
      </p>
      <ul className="mt-10 border-b border-border">
        {writeups.map((w) => (
          <li key={w.slug} className="border-t border-border py-6">
            <Link href={`/write-ups/${w.slug}`} className="group block">
              <h2 className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-text transition-colors group-hover:text-accent sm:text-[21px]">
                {w.title}
              </h2>
              <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.6] text-text-soft sm:text-[16px]">{w.summary}</p>
              <p className="mt-2 font-mono text-[11.5px] text-faint">
                {w.readingMinutes} min read · Updated {w.updated}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
