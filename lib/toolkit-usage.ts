import { projects } from "@/data/projects";
import { research } from "@/data/research";
import { toolRows, type Tool } from "@/data/toolkit";

export type ToolUse = { title: string; href: string };

/** Projects and research items whose stack, tags or methods mention the tool. */
function usageFor(tool: Tool): ToolUse[] {
  if (!tool.match.length) return [];
  const hit = (items: string[]) => items.some((item) => tool.match.some((m) => item.includes(m)));
  const uses: ToolUse[] = projects
    .filter((p) => hit([...p.stack, ...p.tags]))
    .map((p) => ({ title: p.title, href: `/projects/${p.slug}` }));
  for (const group of research) {
    for (const item of group.items) {
      if (hit(item.methods) && !uses.some((u) => u.title === item.title)) {
        uses.push({ title: item.title.length > 48 ? `${item.title.split(":")[0]}` : item.title, href: "/research" });
      }
    }
  }
  return uses;
}

export function toolkitWithUsage() {
  return toolRows.map((row) => ({
    ...row,
    tools: row.tools.map((tool) => ({ ...tool, uses: usageFor(tool) })),
  }));
}
