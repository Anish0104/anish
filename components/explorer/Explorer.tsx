"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { resume } from "@/data/profile";
import { projects } from "@/data/projects";
import { shelf } from "@/data/shelf";
import { writeups } from "@/data/writeups";
import { PROJECT_LINES, sendMiniAnish } from "@/lib/companion-fun";

/**
 * The site as a code-editor file explorer, fixed on the left from 1024px up
 * and a slide-in drawer below that. Home-page files scroll to their section;
 * project files open that project's book on the shelf.
 */

export const OPEN_PROJECT_EVENT = "shelf-open-project";

type Kind = "tsx" | "py" | "md" | "pdf" | "dart";

const KIND: Record<Kind, { glyph: string; glyphColor: string; file: string }> = {
  tsx: { glyph: "⚛", glyphColor: "#61b8e8", file: "#a9d9f5" },
  py: { glyph: "◆", glyphColor: "#d9a514", file: "#f6dc86" },
  dart: { glyph: "◇", glyphColor: "#e07a3c", file: "#f5b48a" },
  md: { glyph: "◊", glyphColor: "#9aa0ab", file: "#cfd3da" },
  pdf: { glyph: "▤", glyphColor: "#d9534f", file: "#f5b1ae" },
};

function extFor(stack: string[]): Kind {
  if (stack.some((s) => /Flutter/.test(s))) return "dart";
  if (stack.some((s) => /React|Next|TypeScript|Vite/.test(s))) return "tsx";
  return "py";
}

function FileIcon({ kind }: { kind: Kind }) {
  const k = KIND[kind];
  return (
    <>
      <span aria-hidden="true" className="w-3 shrink-0 text-center text-[11px]" style={{ color: k.glyphColor }}>
        {k.glyph}
      </span>
      <svg aria-hidden="true" width="13" height="15" viewBox="0 0 13 15" className="shrink-0">
        <path d="M1.5 1h6.5l3.5 3.5V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V1.5a.5.5 0 0 1 .5-.5Z" fill={k.file} />
        <path d="M8 1v3.5h3.5" fill="none" stroke="rgb(0 0 0 / 0.12)" />
      </svg>
    </>
  );
}

function FolderIcon() {
  return (
    <svg aria-hidden="true" width="15" height="12" viewBox="0 0 15 12" className="shrink-0">
      <path d="M1 2.2C1 1.5 1.5 1 2.2 1h3.3l1.4 1.5h6c.7 0 1.1.5 1.1 1.1v6.2c0 .7-.5 1.2-1.1 1.2H2.2C1.5 11 1 10.5 1 9.8Z" fill="#9ea3f2" />
    </svg>
  );
}

type Entry =
  | { type: "file"; name: string; kind: Kind; href: string; section?: string; project?: string; external?: boolean }
  | { type: "folder"; name: string; children: Entry[] };

function buildTree(): Entry[] {
  const shelfProjects = shelf
    .map((s) => projects.find((p) => p.slug === s.slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  return [
    { type: "file", name: "home.tsx", kind: "tsx", href: "/", section: "top" },
    { type: "file", name: "about.md", kind: "md", href: "/#a-few-words", section: "a-few-words" },
    {
      type: "folder",
      name: "skills",
      children: [{ type: "file", name: "toolkit.tsx", kind: "tsx", href: "/#toolkit", section: "toolkit" }],
    },
    {
      type: "folder",
      name: "projects",
      children: [
        ...shelfProjects.map(
          (p): Entry => ({
            type: "file",
            name: `${p.slug}.${extFor(p.stack)}`,
            kind: extFor(p.stack),
            href: `/#project-${p.slug}`,
            project: p.slug,
          })
        ),
        { type: "file", name: "all-projects.md", kind: "md", href: "/projects" },
      ],
    },
    { type: "file", name: "experience.md", kind: "md", href: "/#experience", section: "experience" },
    {
      type: "folder",
      name: "research",
      children: [
        { type: "file", name: "research.md", kind: "md", href: "/research" },
        ...(resume.available
          ? [{ type: "file", name: "resume.pdf", kind: "pdf", href: resume.path, external: true } as Entry]
          : []),
      ],
    },
    {
      type: "folder",
      name: "write-ups",
      children: writeups.map((w): Entry => ({ type: "file", name: `${w.slug}.md`, kind: "md", href: `/write-ups/${w.slug}` })),
    },
    { type: "file", name: "misc.md", kind: "md", href: "/misc" },
    { type: "file", name: "contact.tsx", kind: "tsx", href: "/#contact", section: "contact" },
  ];
}

const TREE = buildTree();
const SECTIONS = ["a-few-words", "toolkit", "projects", "experience", "contact"];
/** The walkable surface at the top of each home section, for the courier run. */
const COURIER_SURFACE: Record<string, string> = {
  "a-few-words": "home-1",
  toolkit: "home-skills",
  projects: "home-2",
  experience: "home-3",
  contact: "home-contact",
};

function Tree({
  entries,
  depth,
  pathname,
  section,
  openProject,
  onFile,
}: {
  entries: Entry[];
  depth: number;
  pathname: string;
  section: string;
  openProject: string;
  onFile: (e: Extract<Entry, { type: "file" }>, ev: React.MouseEvent) => void;
}) {
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  return (
    <ul className={depth ? "explorer-branch" : ""}>
      {entries.map((entry) => {
        if (entry.type === "folder") {
          const isClosed = closed[entry.name];
          return (
            <li key={entry.name}>
              <button
                type="button"
                className="explorer-row font-semibold text-text"
                aria-expanded={!isClosed}
                onClick={() => setClosed((c) => ({ ...c, [entry.name]: !c[entry.name] }))}
              >
                <span aria-hidden="true" className={`w-3 shrink-0 text-center text-[10px] text-faint transition-transform ${isClosed ? "-rotate-90" : ""}`}>
                  ⌄
                </span>
                <FolderIcon />
                <span>{entry.name}</span>
              </button>
              {isClosed ? null : (
                <Tree entries={entry.children} depth={depth + 1} pathname={pathname} section={section} openProject={openProject} onFile={onFile} />
              )}
            </li>
          );
        }
        const onHome = pathname === "/";
        const active = entry.project
          ? onHome && section === "projects" && openProject === entry.project
          : entry.section
            ? onHome && (entry.section === section || (entry.section === "top" && !section))
            : pathname === entry.href || (entry.href !== "/" && pathname.startsWith(`${entry.href}/`));
        const cls = `explorer-row ${active ? "explorer-row-on" : ""}`;
        const body = (
          <>
            <FileIcon kind={entry.kind} />
            <span className="truncate">{entry.name}</span>
          </>
        );
        return (
          <li key={entry.name}>
            {entry.external ? (
              <a href={entry.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            ) : (
              <Link href={entry.href} className={cls} aria-current={active ? "page" : undefined} onClick={(ev) => onFile(entry, ev)} scroll={false}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Explorer() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [section, setSection] = useState("");
  const [openProject, setOpenProject] = useState(shelf[0]?.slug ?? "");
  const [drawer, setDrawer] = useState(false);

  // Section in view on the home page.
  useEffect(() => {
    if (pathname !== "/") return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setSection(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => {
      if (window.scrollY < 200) setSection("");
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [pathname]);

  // The shelf reports which book is open so the matching file lights up.
  useEffect(() => {
    const onOpen = (e: Event) => setOpenProject((e as CustomEvent<string>).detail);
    window.addEventListener("shelf-opened", onOpen);
    return () => window.removeEventListener("shelf-opened", onOpen);
  }, []);

  const onFile = (entry: Extract<Entry, { type: "file" }>, ev: React.MouseEvent) => {
    setDrawer(false);
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    if (pathname === "/" && (entry.section || entry.project)) {
      ev.preventDefault();
      if (entry.project) window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: entry.project }));
      const id = entry.project ? "projects" : entry.section!;
      // Mini Anish runs ahead to the section, carrying the "file".
      const surface = COURIER_SURFACE[id];
      const target = document.getElementById(id);
      if (surface && target) {
        const box = target.getBoundingClientRect();
        sendMiniAnish({
          surface,
          docX: box.left + Math.min(box.width * 0.3, 240) + window.scrollX,
          say: entry.project ? PROJECT_LINES[entry.project] ?? `Here's ${entry.name}!` : `Here's ${entry.name}!`,
          pose: "wave",
          props: ["resume"],
          ms: 2400,
        });
      }
      if (id === "top") window.scrollTo({ top: 0, behavior });
      else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
      history.replaceState(null, "", entry.section === "top" ? "/" : entry.href.slice(1));
      return;
    }
    if (entry.section === "top") {
      ev.preventDefault();
      router.push("/");
      window.scrollTo({ top: 0 });
    }
  };

  const card = (
    <nav aria-label="Site" className="explorer-card">
      <div className="flex items-center gap-1.5 border-b border-border px-3 pb-2.5 pt-1">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-2 font-mono text-[12px] text-faint">explorer</span>
      </div>
      <div className="px-1.5 pb-2 pt-2">
        <Tree entries={TREE} depth={0} pathname={pathname} section={section} openProject={openProject} onFile={onFile} />
      </div>
    </nav>
  );

  return (
    <>
      {/* Wide screens: the name (Mini Anish's perch) scrolls with the page;
          the explorer card under it stays pinned. */}
      <aside className="explorer-desktop" aria-label="Site explorer">
        <div className="explorer-name">
          <Link href="/" className="text-[38px] font-semibold leading-none tracking-[-0.034em] text-text">
            Anish <span data-companion-home="">Shirodkar</span>
          </Link>
        </div>
        <div className="explorer-sticky">{card}</div>
      </aside>

      <button
        type="button"
        className="explorer-fab"
        aria-expanded={drawer}
        aria-controls="explorer-drawer"
        onClick={() => setDrawer(true)}
      >
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-1">explorer</span>
      </button>
      {drawer ? (
        <div className="explorer-overlay" onClick={() => setDrawer(false)}>
          <div
            id="explorer-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site explorer"
            className="explorer-drawer"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}
          >
            <button type="button" onClick={() => setDrawer(false)} className="absolute right-3 top-3 rounded-full px-2 font-mono text-[12px] text-muted hover:text-text" aria-label="Close explorer">
              ✕
            </button>
            <p className="px-1 pr-8 text-[22px] font-semibold tracking-[-0.03em] text-text">Anish Shirodkar</p>
            <div className="mt-4">{card}</div>
          </div>
        </div>
      ) : null}
    </>
  );
}
