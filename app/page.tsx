import AskBox from "@/components/AskBox";
import ExperienceRow from "@/components/ExperienceRow";
import HandNote from "@/components/HandNote";
import Hero from "@/components/Hero";
import HomeHighlights from "@/components/HomeHighlights";
import ProjectGallery from "@/components/ProjectGallery";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";
import { featuredProjects } from "@/data/projects";
import CompanionSurface from "@/components/companion/CompanionSurface";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeHighlights />
      <AskBox />

      {/*
        The one dark band on the page. The `dark` class switches the theme
        variables for everything inside, so cards and text follow without
        their own overrides; the full-bleed background is a 100vw pseudo-element.
      */}
      <section className="dark relative isolate mt-16 py-14 text-text before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:border-y before:border-white/5 before:bg-[#111216] sm:mt-20 sm:py-16">
        <CompanionSurface id="home-1" height={56} offset={10} />
        <div className="relative">
          <HandNote arrow="down" className="absolute -top-9 left-[13.5rem] rotate-[-5deg] sm:left-[15.5rem]">
            start here
          </HandNote>
          <SectionHeading
            title="Things I’ve built"
            action={{ label: "All projects", href: "/projects" }}
          />
        </div>
        <div className="mt-7">
          <ProjectGallery
            projects={featuredProjects}
            columns={2}
            priorityCount={2}
          />
        </div>
      </section>

      <section className="relative mt-16 pt-4 sm:mt-20">
        <CompanionSurface id="home-2" height={56} offset={10} />
        <div className="relative">
          <SectionHeading
            title="Where I’ve worked"
            action={{ label: "All experience", href: "/experience" }}
          />
          <HandNote arrow="down-right" className="absolute -bottom-[4.25rem] right-[8.5rem] rotate-[4deg]">
            currently here
          </HandNote>
        </div>
        <ol className="mt-6 border-b border-border">
          {experience.slice(0, 2).map((entry) => (
            <ExperienceRow key={entry.slug} entry={entry} />
          ))}
        </ol>
      </section>
    </>
  );
}
