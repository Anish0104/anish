import type { Metadata } from "next";
import Link from "next/link";
import CompanionSurface from "@/components/companion/CompanionSurface";
import { research } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research by Anish Shirodkar: clinical transformers, conformal prediction under distribution shift, and neuroimaging.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <div className="mt-12 sm:mt-14">
      <h1 className="text-balance text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">
        Research
      </h1>
      <p className="mt-4 max-w-[60ch] text-pretty text-[16.5px] leading-[1.6] text-text-soft sm:text-[18px]">
        What I am working on, what comes next, and what came before. Status is stated as it is:
        nothing here is called published until it is.
      </p>

      {research.map((group, index) => (
        <section key={group.heading} className="relative mt-14 sm:mt-16">
          <CompanionSurface id={`research-${index}`} height={56} offset={10} />
          <h2 className="font-mono text-[11px] uppercase tracking-label text-muted">{group.heading}</h2>
          <ul className="mt-4 border-b border-border">
            {group.items.map((item) => (
              <li key={item.slug} id={item.slug} className="scroll-mt-8 border-t border-border py-7">
                <div className="flex flex-col gap-x-8 gap-y-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="max-w-[60ch] text-[18px] font-semibold leading-snug sm:text-[20px]">
                    {item.title}
                  </h3>
                  <p className="shrink-0 font-mono text-[11.5px] text-faint sm:text-right">{item.dates}</p>
                </div>
                <p className="mt-1.5 text-[14.5px] text-muted">{item.where}</p>
                <p className="mt-3 inline-flex rounded-full border border-border px-3 py-1 font-mono text-[11.5px] text-text-soft">
                  {item.status}
                </p>
                <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.65] text-text-soft">{item.summary}</p>
                <p className="mt-3 font-mono text-[12px] text-faint">{item.methods.join(" · ")}</p>
                {item.links.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {item.links.map((link) =>
                      link.href.startsWith("/") ? (
                        <Link key={link.href} href={link.href} className="link-underline font-mono text-[12.5px] text-accent">
                          {link.label} →
                        </Link>
                      ) : (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="link-underline font-mono text-[12.5px] text-accent"
                        >
                          {link.label} ↗
                        </a>
                      )
                    )}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
