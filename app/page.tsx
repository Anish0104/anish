import Link from "next/link";
import AskBox from "@/components/AskBox";
import Hero from "@/components/Hero";
import AFewWords from "@/components/home/AFewWords";
import BookShelf, { type Book } from "@/components/home/BookShelf";
import LetsBuild from "@/components/home/LetsBuild";
import PosterHead from "@/components/home/PosterHead";
import ExperienceRow from "@/components/ExperienceRow";
import ToolkitTiles from "@/components/home/ToolkitTiles";
import CompanionSurface from "@/components/companion/CompanionSurface";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { shelf } from "@/data/shelf";
import { toolkitWithUsage } from "@/lib/toolkit-usage";

const books: Book[] = shelf.flatMap(({ slug, color }) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return [];
  return [
    {
      slug: p.slug,
      title: p.title,
      tagline: p.category,
      blurb: p.blurb,
      category: p.category,
      award: p.award,
      stack: p.stack,
      cover: p.cover ? { src: p.cover.src, alt: p.cover.alt } : undefined,
      demo: p.demo,
      repoUrl: p.repoUrl,
      color,
    },
  ];
});
const liveCount = books.filter((b) => b.demo).length;

export default function HomePage() {
  const rows = toolkitWithUsage();
  const tileRows = [
    [...rows[0].tools, ...rows[1].tools],
    [...rows[2].tools, ...rows[3].tools],
  ];

  return (
    <>
      <Hero />

      <section id="a-few-words" className="relative mt-16 scroll-mt-8 sm:mt-20">
        <CompanionSurface id="home-1" height={56} offset={10} />
        <AFewWords />
      </section>

      <div className="mt-20 sm:mt-24">
        <AskBox />
      </div>

      <section id="toolkit" className="relative mt-24 scroll-mt-8 sm:mt-28">
        <CompanionSurface id="home-skills" height={56} offset={10} />
        <PosterHead eyebrow="Technical skills" title="My toolkit" sub="What I reach for, from training models to shipping products." />
        <ToolkitTiles rows={tileRows} />
      </section>

      <section id="projects" className="relative mt-24 scroll-mt-8 sm:mt-28">
        <CompanionSurface id="home-2" height={56} offset={10} />
        <PosterHead eyebrow="Projects" title="What I’ve built" sub="Hover to explore, click to open.">
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-[12.5px] text-text-soft shadow-card">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22a55a]" aria-hidden="true" />
            {liveCount} of {books.length} with live demos
          </p>
        </PosterHead>
        <BookShelf books={books} />
        <p className="mt-6 text-center">
          <Link href="/projects" className="link-underline font-mono text-[12.5px] text-accent">
            All {projects.length} projects →
          </Link>
        </p>
      </section>

      <section id="experience" className="relative mt-24 scroll-mt-8 sm:mt-28">
        <CompanionSurface id="home-3" height={56} offset={10} />
        <PosterHead eyebrow="Experience" title="Where I’ve worked" />
        <ol className="mt-8 border-b border-border">
          {experience.slice(0, 2).map((entry) => (
            <ExperienceRow key={entry.slug} entry={entry} />
          ))}
        </ol>
        <p className="mt-6 text-center">
          <Link href="/experience" className="link-underline font-mono text-[12.5px] text-accent">
            All experience →
          </Link>
        </p>
      </section>

      <section id="contact" className="relative mt-28 scroll-mt-8 sm:mt-32">
        <CompanionSurface id="home-contact" height={56} offset={10} />
        <LetsBuild />
      </section>
    </>
  );
}
