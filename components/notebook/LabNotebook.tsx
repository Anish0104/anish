import Image from "next/image";
import type { Project } from "@/data/projects";
import AciSimulator from "@/components/charts/AciSimulator";
import MarginToggle from "@/components/charts/MarginToggle";

/**
 * A project page written up as a lab notebook: numbered entries on ruled
 * paper, with screenshots pinned in. Every entry comes straight from the
 * project's own data (problem, challenge, details, decisions, results), so a
 * project only gets the entries it actually has.
 */

type Entry = {
  title: string;
  body: React.ReactNode;
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="select-none font-hand text-[20px] text-accent">
            –
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Pinned({ src, caption, tilt }: { src: string; caption: string; tilt: number }) {
  return (
    <figure className="notebook-pinned" style={{ rotate: `${tilt}deg` }}>
      <span className="notebook-pin" aria-hidden="true" />
      <div className="overflow-hidden rounded-[3px] border border-border">
        <Image
          src={src}
          alt={caption}
          width={1600}
          height={1000}
          sizes="(max-width: 700px) 90vw, 560px"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2 font-hand text-[18px] leading-tight text-text-soft">{caption}</figcaption>
    </figure>
  );
}

export default function LabNotebook({ project }: { project: Project }) {
  const entries: Entry[] = [];

  if (project.problem) entries.push({ title: "The problem", body: <p>{project.problem}</p> });
  if (project.challenge) entries.push({ title: "What made it hard", body: <p>{project.challenge}</p> });

  entries.push({
    title: "What I built",
    body: (
      <>
        <Bullets items={project.details} />
        {project.screenshots?.length ? (
          <div className="mt-8 grid gap-8 pb-4 sm:grid-cols-2">
            {project.screenshots.map((shot, i) => (
              <Pinned key={shot.src} src={shot.src} caption={shot.caption} tilt={i % 2 ? 1.2 : -1.4} />
            ))}
          </div>
        ) : null}
      </>
    ),
  });

  if (project.decisions?.length) entries.push({ title: "Calls I made", body: <Bullets items={project.decisions} /> });
  if (project.results?.length) entries.push({ title: "How it turned out", body: <Bullets items={project.results} /> });

  if (project.viz) {
    entries.push({
      title: "Try it yourself",
      body: project.viz === "aci" ? <AciSimulator compact /> : <MarginToggle />,
    });
  }

  return (
    <section aria-label="Lab notebook" className="notebook mt-12">
      <header className="notebook-head">
        <span className="font-hand text-[26px] leading-none text-text">Lab notebook</span>
        <span className="font-mono text-[11px] uppercase tracking-label text-faint">{project.title}</span>
      </header>

      <ol className="notebook-paper">
        {entries.map((entry, i) => (
          <li key={entry.title} className="notebook-entry">
            <h2 className="notebook-entry-title">
              <span className="font-mono text-[11px] tracking-label text-faint">
                ENTRY {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-hand text-[25px] leading-none text-accent">{entry.title}</span>
            </h2>
            <div className="notebook-entry-body">{entry.body}</div>
          </li>
        ))}

        <li className="notebook-entry">
          <h2 className="notebook-entry-title">
            <span className="font-mono text-[11px] tracking-label text-faint">BUILT WITH</span>
          </h2>
          <p className="notebook-entry-body font-mono text-[13px] text-text-soft">{project.stack.join(" · ")}</p>
        </li>
      </ol>
    </section>
  );
}
