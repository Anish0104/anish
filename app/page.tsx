import AskBox from "@/components/AskBox";
import ExperienceRow from "@/components/ExperienceRow";
import Hero from "@/components/Hero";
import AFewWords from "@/components/home/AFewWords";
import ContactSection from "@/components/home/ContactSection";
import HomeSectionHead from "@/components/home/HomeSectionHead";
import ProjectShelf, { type ShelfProject } from "@/components/home/ProjectShelf";
import Toolkit from "@/components/home/Toolkit";
import CompanionSurface from "@/components/companion/CompanionSurface";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { shelf } from "@/data/shelf";
import { toolkitWithUsage } from "@/lib/toolkit-usage";

const shelfProjects: ShelfProject[] = shelf.flatMap(({ slug, color }) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return [];
  return [
    {
      slug: p.slug,
      title: p.title,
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

export default function HomePage() {
  return (
    <>
      <Hero />
      <AskBox />

      <section id="a-few-words" className="relative mt-20 scroll-mt-8 sm:mt-24">
        <CompanionSurface id="home-1" height={56} offset={10} />
        <AFewWords />
      </section>

      <section id="toolkit" className="relative mt-20 scroll-mt-8 sm:mt-24">
        <CompanionSurface id="home-skills" height={56} offset={10} />
        <HomeSectionHead
          file="toolkit.ts"
          title="My toolkit"
          sub="What I reach for, by the kind of work. Tap a tool to see where I used it."
          action={{ label: "Every tool", href: "/about#skills" }}
        />
        <Toolkit rows={toolkitWithUsage()} />
      </section>

      <section id="projects" className="relative mt-20 scroll-mt-8 sm:mt-24">
        <CompanionSurface id="home-2" height={56} offset={10} />
        <HomeSectionHead
          file="projects/"
          title="Things I’ve built"
          sub="Open a spine to see the project."
          action={{ label: "All projects", href: "/projects" }}
        />
        <ProjectShelf projects={shelfProjects} />
      </section>

      <section id="experience" className="relative mt-20 scroll-mt-8 sm:mt-24">
        <CompanionSurface id="home-3" height={56} offset={10} />
        <HomeSectionHead
          file="experience.md"
          title="Where I’ve worked"
          action={{ label: "All experience", href: "/experience" }}
        />
        <ol className="mt-6 border-b border-border">
          {experience.slice(0, 3).map((entry) => (
            <ExperienceRow key={entry.slug} entry={entry} />
          ))}
        </ol>
      </section>

      <section id="contact" className="relative mt-20 scroll-mt-8 sm:mt-24">
        <ContactSection />
      </section>
    </>
  );
}
