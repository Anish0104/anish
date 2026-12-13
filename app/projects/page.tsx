import type { Metadata } from "next";
import GitHubStats from "@/components/GitHubStats";
import ProjectGallery from "@/components/ProjectGallery";
import { projects } from "@/data/projects";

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

        <div className="mt-10">
          <ProjectGallery projects={projects} showFilters priorityCount={2} headingLevel="h2" />
        </div>
      </section>

      <GitHubStats />
    </>
  );
}
