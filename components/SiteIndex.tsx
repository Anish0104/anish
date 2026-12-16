"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { writeups } from "@/data/writeups";
import { spineColors } from "@/data/shelf";
import { resume } from "@/data/profile";

/**
 * The site as a small index on the left of wide screens: the home page's
 * sections (highlighted as you scroll), every project, the write-ups and the
 * other pages. Hidden below 1280px, where the header nav is enough.
 */

const HOME_SECTIONS = [
  { id: "a-few-words", label: "a few words" },
  { id: "toolkit", label: "toolkit" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "contact", label: "say hi" },
];

const DAYPART_LINE: Record<string, string> = {
  morning: "morning light on the desk",
  afternoon: "afternoon sun on the desk",
  evening: "the desk lamp is on",
  night: "late night at the desk",
};

function Row({
  href,
  active,
  depth = 0,
  dot,
  children,
  external,
}: {
  href: string;
  active?: boolean;
  depth?: number;
  dot?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls = `site-index-row ${active ? "site-index-row-on" : ""}`;
  const inner = (
    <>
      {dot ? <span className="site-index-dot" style={{ background: dot }} aria-hidden="true" /> : null}
      <span className="truncate">{children}</span>
    </>
  );
  return (
    <li style={{ paddingLeft: depth * 14 }}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls} aria-current={active ? "page" : undefined}>
          {inner}
        </Link>
      )}
    </li>
  );
}

function Folder({
  label,
  count,
  open,
  onToggle,
  active,
  children,
}: {
  label: string;
  count: number;
  open: boolean;
  onToggle: () => void;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <button type="button" onClick={onToggle} aria-expanded={open} className={`site-index-row w-full ${active ? "text-text" : ""}`}>
        <span aria-hidden="true" className={`inline-block w-3 text-faint transition-transform ${open ? "rotate-90" : ""}`}>
          ›
        </span>
        <span>{label}</span>
        <span className="ml-auto text-[10.5px] text-faint">{count}</span>
      </button>
      {open ? <ul className="site-index-branch">{children}</ul> : null}
    </li>
  );
}

export default function SiteIndex() {
  const pathname = usePathname() ?? "/";
  const onHome = pathname === "/";
  const [section, setSection] = useState("");
  // Folders open by themselves on their own pages unless the visitor toggled them.
  const [manualProjects, setOpenProjects] = useState<boolean | null>(null);
  const [manualWriteups, setOpenWriteups] = useState<boolean | null>(null);
  const openProjects = manualProjects ?? pathname.startsWith("/projects");
  const openWriteups = manualWriteups ?? pathname.startsWith("/write-ups");
  const [daypart, setDaypart] = useState("");

  useEffect(() => {
    const read = () => setDaypart(document.documentElement.getAttribute("data-daypart") ?? "");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-daypart"] });
    return () => mo.disconnect();
  }, []);

  // Which home section is in view.
  useEffect(() => {
    if (!onHome) return;
    const els = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setSection(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  const is = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside aria-label="Site index" className="site-index">
      <p className="px-2 font-mono text-[12px] text-faint">anishshirodkar.me/</p>
      <ul className="mt-2 space-y-px">
        <Row href="/" active={onHome && !section}>
          index
        </Row>
        <li>
          <ul className="site-index-branch">
            {HOME_SECTIONS.map((s) => (
              <Row key={s.id} href={`/#${s.id}`} active={onHome && section === s.id}>
                <span className="text-faint"># </span>
                {s.label}
              </Row>
            ))}
          </ul>
        </li>
        <Folder label="projects/" count={projects.length} open={openProjects} onToggle={() => setOpenProjects(!openProjects)} active={is("/projects")}>
          <Row href="/projects" active={pathname === "/projects"}>
            <span className="text-faint">all projects</span>
          </Row>
          {projects.map((p) => (
            <Row key={p.slug} href={`/projects/${p.slug}`} active={pathname === `/projects/${p.slug}`} dot={spineColors[p.slug]}>
              {p.title}
            </Row>
          ))}
        </Folder>
        <Row href="/research" active={is("/research")}>
          research.md
        </Row>
        <Folder label="write-ups/" count={writeups.length} open={openWriteups} onToggle={() => setOpenWriteups(!openWriteups)} active={is("/write-ups")}>
          {writeups.map((w) => (
            <Row key={w.slug} href={`/write-ups/${w.slug}`} active={pathname === `/write-ups/${w.slug}`}>
              {w.slug}.md
            </Row>
          ))}
        </Folder>
        <Row href="/experience" active={is("/experience")}>
          experience.md
        </Row>
        <Row href="/about" active={is("/about")}>
          about.md
        </Row>
        <Row href="/misc" active={is("/misc")}>
          misc/
        </Row>
        {resume.available ? (
          <Row href={resume.path} external>
            resume.pdf
          </Row>
        ) : null}
      </ul>
      {daypart ? (
        <p className="mt-4 border-t border-border px-2 pt-3 font-hand text-[17px] leading-tight text-muted">
          {DAYPART_LINE[daypart]}
        </p>
      ) : null}
    </aside>
  );
}
