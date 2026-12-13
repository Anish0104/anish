import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExperienceRow from "@/components/ExperienceRow";
import ProjectGallery from "@/components/ProjectGallery";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";
import { email, resume } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { getTailored, tailored } from "@/data/tailored";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return tailored.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getTailored(slug);
  if (!entry) return { title: "Not found" };
  return {
    title: `For ${entry.company}`,
    description: `Anish Shirodkar's work, ordered for the ${entry.role} role at ${entry.company}.`,
    robots: { index: false, follow: false },
  };
}

export default async function TailoredPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const entry = getTailored(slug);
  if (!entry) notFound();

  const chosen = entry.projects
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  const groups = entry.skills
    .map((id) => skillGroups.find((g) => g.id === id))
    .filter((g): g is (typeof skillGroups)[number] => Boolean(g));
  const roles = entry.experience
    .map((s) => experience.find((e) => e.slug === s))
    .filter((e): e is (typeof experience)[number] => Boolean(e));

  return (
    <div className="mt-12 sm:mt-14">
      <p className="font-mono text-[11px] uppercase tracking-label text-accent">
        For {entry.company} · {entry.role}
      </p>
      <h1 className="mt-2 text-balance text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">
        Hi {entry.company} team, I&rsquo;m Anish.
      </h1>
      <p className="mt-4 max-w-[62ch] text-pretty text-[16.5px] leading-[1.65] text-text-soft sm:text-[18px]">
        MS Computer Science at Rutgers, graduating May 2027. {entry.pitch}
      </p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12.5px]">
        {resume.available ? (
          <Link href="/resume" className="link-underline text-accent">
            Resume →
          </Link>
        ) : null}
        <a href={`mailto:${email}`} className="link-underline text-accent">
          {email}
        </a>
        {entry.showResearch ? (
          <Link href="/research" className="link-underline text-accent">
            Research →
          </Link>
        ) : null}
      </div>

      <section className="mt-14 border-t border-border pt-10">
        <SectionHeading title="Most relevant work" action={{ label: "All projects", href: "/projects" }} />
        <div className="mt-6">
          <ProjectGallery projects={chosen} columns={2} priorityCount={2} />
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <SectionHeading title="Relevant skills" />
        <dl className="mt-6 space-y-4">
          {groups.map((group) => (
            <div key={group.id} className="grid gap-1 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="font-mono text-[12px] uppercase tracking-label text-muted">{group.label}</dt>
              <dd className="text-[15px] leading-[1.6] text-text-soft">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <SectionHeading title="Experience" action={{ label: "All experience", href: "/experience" }} />
        <ol className="mt-6 border-b border-border">
          {roles.map((role) => (
            <ExperienceRow key={role.slug} entry={role} />
          ))}
        </ol>
      </section>
    </div>
  );
}
