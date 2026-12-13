import { certifications, education, skillGroups } from "@/data/skills";
import { experience, leadership, publications, teaching } from "@/data/experience";
import { hackathons, projects } from "@/data/projects";
import { profile, email } from "@/data/profile";
import { research } from "@/data/research";
import { writeups } from "@/data/writeups";

/**
 * Everything the "Ask about my work" box can quote, one sentence per unit.
 *
 * Built only from the site's own data files, so an answer can never contain
 * anything that is not already published on the site. `context` is used for
 * matching (a sentence about Margin should match a question that names
 * Margin) but is never shown as part of the answer.
 */

export type Source = { label: string; href: string };
export type Unit = {
  id: number;
  text: string;
  /** The next sentence of the same paragraph, shown with the quote for context. */
  follow?: string;
  context: string;
  source: Source;
};

function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/)
    .map((s) => s.trim())
    .filter((s) => s.split(" ").length >= 4);
}

function build(): Unit[] {
  const units: Unit[] = [];
  const add = (text: string, context: string, source: Source) => {
    const list = sentences(text);
    list.forEach((sentence, i) => {
      units.push({ id: units.length, text: sentence, follow: list[i + 1], context, source });
    });
  };
  const addLine = (text: string, context: string, source: Source) => {
    units.push({ id: units.length, text: text.trim(), context, source });
  };

  const about: Source = { label: "About", href: "/about" };
  add(profile.intro, "Anish Shirodkar about me who are you", { label: "Home", href: "/" });
  addLine(`Anish is ${profile.location.replace(/^Based/, "based").replace(/\.$/, "")}.`, "location where live based", about);
  addLine(`You can reach Anish at ${email}.`, "contact email reach hire", about);

  for (const entry of education) {
    const context = `${entry.institution} education degree school university study`;
    addLine(`${entry.credential}, ${entry.institution} (${entry.dates}).`, context, { label: "Education", href: "/about" });
    if (entry.detail) addLine(`${entry.credential}: ${entry.detail}.`, `${context} gpa grades`, { label: "Education", href: "/about" });
    if (entry.note) addLine(`${entry.credential}: ${entry.note}.`, `${context} rank`, { label: "Education", href: "/about" });
    for (const group of entry.coursework ?? []) {
      addLine(`${group.label} at ${entry.institution}: ${group.courses.join(", ")}.`, `${context} courses coursework classes`, {
        label: "Education",
        href: "/about",
      });
    }
  }

  for (const job of experience) {
    const source = { label: `${job.role}, ${job.organization}`, href: "/experience" };
    const context = `${job.role} ${job.organization} work experience job`;
    addLine(`${job.role} at ${job.organization}, ${job.dates}.`, context, source);
    add(job.summary, context, source);
    for (const point of job.highlights) add(point, context, source);
  }

  for (const entry of teaching) {
    for (const role of entry.roles) {
      const source = { label: `${role.title}, ${role.course}`, href: "/experience#leadership" };
      const context = `${role.title} ${role.course} teaching assistant TA course class ${entry.organization}`;
      addLine(`${role.title} for ${role.course} at ${entry.organization}, ${entry.dates}.`, context, source);
      for (const point of role.points) add(point, context, source);
    }
  }

  for (const entry of leadership) {
    const source = { label: `${entry.role}, ${entry.organization}`, href: "/experience#leadership" };
    add(`${entry.role} at ${entry.organization}, ${entry.dates}. ${entry.description}`, `${entry.role} ${entry.organization} leadership`, source);
  }

  for (const item of publications) {
    add(item.description, `${item.title} copyright publication registered`, { label: "Copyright", href: "/experience#publications" });
  }

  for (const project of projects) {
    const source = { label: project.title, href: `/projects/${project.slug}` };
    const context = `${project.title} ${project.category} project built ${project.tags.join(" ")}`;
    add(project.blurb, context, source);
    if (project.award) addLine(`${project.title} won ${project.award}.`, `${context} award won prize hackathon`, source);
    if (project.role) add(project.role, `${context} role contribution`, source);
    add(project.summary, context, source);
    for (const detail of project.details) add(detail, context, source);
    for (const result of project.results ?? []) add(result, context, source);
    addLine(`${project.title} uses ${project.stack.join(", ")}.`, `${context} stack tech tools`, source);
  }

  for (const hack of hackathons) {
    addLine(
      `${hack.name} was built at ${hack.event}${hack.award ? ` and won ${hack.award}` : ""}.`,
      `${hack.name} hackathon event`,
      { label: "Hackathons", href: "/projects" }
    );
  }

  for (const group of skillGroups) {
    addLine(`${group.label}: ${group.items.join(", ")}.`, `skills ${group.label} know use tools`, { label: "Skills", href: "/about" });
  }

  for (const cert of certifications) {
    addLine(
      `${cert.name}, ${cert.issuer}${cert.date ? `, ${cert.date}` : ""}.`,
      `certification certificate ${cert.skills.join(" ")}`,
      { label: "Certifications", href: "/about#certifications" }
    );
  }

  for (const group of research) {
    for (const item of group.items) {
      const source = { label: item.title, href: `/research#${item.slug}` };
      const context = `${item.title} research ${item.where} ${item.methods.join(" ")}`;
      if (item.status) addLine(`${item.title}: ${item.status}.`, `${context} status paper`, source);
      add(item.summary, context, source);
    }
  }

  for (const writeup of writeups) {
    const source = { label: writeup.title, href: `/write-ups/${writeup.slug}` };
    const project = writeup.projectSlug ? projects.find((p) => p.slug === writeup.projectSlug) : undefined;
    const context = `${writeup.title} ${project?.title ?? "BEHRT blood pressure hypertension research"}`;
    for (const section of writeup.sections) {
      for (const paragraph of section.paragraphs) add(paragraph, `${context} ${section.heading}`, source);
    }
  }

  return units;
}

export const knowledge: Unit[] = build();
