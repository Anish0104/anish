import ExperienceRow from "@/components/ExperienceRow";
import Hero from "@/components/Hero";
import ProjectGallery from "@/components/ProjectGallery";
import SkillsSection from "@/components/SkillsSection";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";
import { featuredProjects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mt-16 border-t border-border pt-12 sm:mt-20">
        <SectionHeading
          title="Things I’ve built"
          action={{ label: "All projects", href: "/projects" }}
        />
        <div className="mt-6">
          <ProjectGallery
            projects={featuredProjects}
            columns={2}
            priorityCount={2}
          />
        </div>
      </section>

      <section className="mt-16 border-t border-border pt-12 sm:mt-20">
        <SkillsSection />
      </section>

      <section className="mt-16 border-t border-border pt-12 sm:mt-20">
        <SectionHeading
          title="Where I’ve worked"
          action={{ label: "All experience", href: "/experience" }}
        />
        <ol className="mt-6 border-b border-border">
          {experience.slice(0, 2).map((entry) => (
            <ExperienceRow key={entry.slug} entry={entry} />
          ))}
        </ol>
      </section>
    </>
  );
}
