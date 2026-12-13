import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { getProject, githubOwnerAndRepo, githubUrl, type Project } from "@/data/projects";
import { renderMarkdown } from "./markdown";

const OWNER = "Anish0104";

const CANDIDATES = [
  "README.md",
  "readme.md",
  "Readme.md",
  "README.MD",
  "README.markdown",
  "docs/README.md",
  ".github/README.md",
  "README.rst",
  "README.txt",
];

export type ReadmeResult =
  | {
      status: "ok";
      html: string;
      origin: "github" | "snapshot";
      sourceUrl: string;
      githubUrl: string;
      title: string;
      fetchedAt: string;
    }
  | { status: "missing"; githubUrl: string; title: string }
  | { status: "error"; githubUrl: string; title: string; message: string };

async function fetchFromGitHub(project: Project, owner: string, repo: string) {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.raw+json, text/plain",
    "User-Agent": "anishshirodkar.me",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  for (const candidate of CANDIDATES) {
    const url = `https://raw.githubusercontent.com/${owner}/${repo}/${project.branch}/${candidate}`;
    const res = await fetch(url, {
      headers,
      next: { revalidate: 3600, tags: [`readme:${project.slug}`] },
    });
    if (res.ok) {
      const text = await res.text();
      if (text.trim()) {
        return { text, candidate, url };
      }
    }
  }
  return null;
}

async function readSnapshot(slug: string) {
  try {
    const file = path.join(process.cwd(), "data", "readme-snapshots", `${slug}.md`);
    const text = await readFile(file, "utf8");
    return text.trim() ? text : null;
  } catch {
    return null;
  }
}

export async function getReadme(slug: string): Promise<ReadmeResult> {
  const project = getProject(slug);
  if (!project) {
    return {
      status: "error",
      githubUrl: `https://github.com/${OWNER}`,
      title: slug,
      message: "Unknown project.",
    };
  }

  const { owner, repo } = githubOwnerAndRepo(project);
  const repoHref = githubUrl(project);

  let markdown: string | null = null;
  let origin: "github" | "snapshot" = "github";
  let candidate = "README.md";
  let sourceUrl = `${repoHref}#readme`;

  try {
    const live = await fetchFromGitHub(project, owner, repo);
    if (live) {
      markdown = live.text;
      candidate = live.candidate;
      sourceUrl = `${repoHref}/blob/${project.branch}/${live.candidate}`;
    }
  } catch {
    // Fall back to committed snapshot on network errors.
  }

  if (!markdown) {
    markdown = await readSnapshot(slug);
    if (markdown) origin = "snapshot";
  }

  if (!markdown) {
    return { status: "missing", githubUrl: repoHref, title: project.title };
  }

  try {
    const dir = candidate.includes("/")
      ? candidate.slice(0, candidate.lastIndexOf("/"))
      : "";
    const html = await renderMarkdown(markdown, {
      owner,
      repo,
      branch: project.branch,
      dir,
    });
    return {
      status: "ok",
      html,
      origin,
      sourceUrl,
      githubUrl: repoHref,
      title: project.title,
      fetchedAt: new Date().toISOString(),
    };
  } catch (error) {
    return {
      status: "error",
      githubUrl: repoHref,
      title: project.title,
      message: error instanceof Error ? error.message : "Could not render this README.",
    };
  }
}
