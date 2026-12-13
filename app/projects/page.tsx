import type { Metadata } from "next";
import GitHubStats from "@/components/GitHubStats";
import ProjectGallery from "@/components/ProjectGallery";
import { hackathons, projects } from "@/data/projects";
import CompanionSurface from "@/components/companion/CompanionSurface";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Retrieval systems, AI agents, computer vision, and applied ML projects by Anish Shirodkar.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="mt-12 sm:mt-14">
        <h1 className="text-balance text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">
          Things I’ve built
        </h1>
        <p className="mt-4 max-w-[58ch] text-pretty text-[16.5px] leading-[1.6] text-text-soft sm:text-[18px]">
          Retrieval, agents, vision, and applied ML. Every card links to the
          repository and opens its README on the page.
        </p>

        <div className="relative mt-10">
          <CompanionSurface id="projects-1" height={52} offset={8} />
          <ProjectGallery projects={projects} showFilters priorityCount={2} headingLevel="h2" />
        </div>
      </section>

      <section className="mt-16 border-t border-border pt-10 sm:mt-20">
        <h2 className="text-[24px] font-semibold tracking-[-0.026em] sm:text-[28px]">
          Hackathons
        </h2>
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {hackathons.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-x-6 gap-y-1 py-3.5 text-[14.5px] sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div className="min-w-0">
                <span className="font-semibold text-text">{item.name}</span>
                <span className="text-muted">: {item.event}</span>
                {item.award ? (
                  <span className="ml-2 font-mono text-[11.5px] text-accent">
                    ({item.award})
                  </span>
                ) : null}
              </div>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline shrink-0 font-mono text-[12px] text-accent"
              >
                GitHub ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <GitHubStats />
    </>
  );
}
