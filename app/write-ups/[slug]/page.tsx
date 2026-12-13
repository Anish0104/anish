import MarginToggle from "@/components/charts/MarginToggle";
import RocCurve from "@/components/charts/RocCurve";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWriteup, writeups } from "@/data/writeups";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return writeups.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const writeup = getWriteup(slug);
  if (!writeup) return { title: "Not found" };
  return {
    title: writeup.title,
    description: writeup.summary,
    alternates: { canonical: `/write-ups/${writeup.slug}` },
  };
}

export default async function WriteupPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const writeup = getWriteup(slug);
  if (!writeup) notFound();

  return (
    <article className="mx-auto mt-12 max-w-[68ch] sm:mt-14">
      <p className="font-mono text-[11px] uppercase tracking-label text-accent">
        Write-up · {writeup.readingMinutes} min read · {writeup.updated}
      </p>
      <h1 className="mt-2 text-balance text-[30px] font-semibold leading-tight tracking-[-0.03em] sm:text-[38px]">
        {writeup.title}
      </h1>
      <p className="mt-4 text-pretty text-[17px] leading-[1.6] text-text-soft sm:text-[18.5px]">{writeup.summary}</p>

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12.5px]">
        {writeup.projectSlug ? (
          <Link href={`/projects/${writeup.projectSlug}`} className="link-underline text-accent">
            Project page →
          </Link>
        ) : (
          <Link href="/research" className="link-underline text-accent">
            Research →
          </Link>
        )}
        {writeup.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener" className="link-underline text-accent">
            {link.label} ↗
          </a>
        ))}
      </div>

      {writeup.slug === "margin" ? <MarginToggle /> : writeup.slug === "behrt-blood-pressure" ? <RocCurve /> : null}

      <div className="mt-10 space-y-10">
        {writeup.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-[21px] font-semibold tracking-[-0.02em] sm:text-[23px]">{section.heading}</h2>
            <div className="mt-3 space-y-4">
              {section.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-[16px] leading-[1.75] text-text-soft sm:text-[17px]">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
