"use client";

import Link from "next/link";
import { useState } from "react";
import { toolIcons } from "@/lib/tool-icons";
import type { Tool, ToolRow } from "@/data/toolkit";
import type { ToolUse } from "@/lib/toolkit-usage";

type Row = Omit<ToolRow, "tools"> & { tools: (Tool & { uses: ToolUse[] })[] };

function Logo({ tool }: { tool: Tool }) {
  const icon = tool.icon ? toolIcons[tool.icon] : undefined;
  if (!icon) {
    return (
      <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-text font-mono text-[8.5px] font-bold text-bg">
        {tool.monogram}
      </span>
    );
  }
  // Black logos (Next.js, Ollama) follow the text colour; very dark ones
  // (NumPy, pandas, YOLO) switch to it in dark mode so they stay visible.
  const black = icon.hex.toLowerCase() === "#000000";
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(icon.hex.slice(i, i + 2), 16));
  const veryDark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill={black ? "currentColor" : icon.hex}
      className={`shrink-0 ${veryDark && !black ? "tool-logo-dark" : ""}`}
    >
      <path d={icon.path} />
    </svg>
  );
}

function tint(tool: Tool) {
  const hex = tool.icon ? toolIcons[tool.icon]?.hex : undefined;
  return hex && hex.toLowerCase() !== "#000000" ? hex : "var(--text)";
}

export default function Toolkit({ rows }: { rows: Row[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="mt-8 space-y-7">
      {rows.map((row) => {
        const openTool = row.tools.find((t) => `${row.id}:${t.name}` === open);
        return (
          <div key={row.id} className="grid gap-3 sm:grid-cols-[13.5rem_1fr] sm:gap-6">
            <h3 className="pt-1.5 text-[15px] font-semibold leading-snug text-text">{row.label}</h3>
            <div>
              <ul className="flex flex-wrap gap-2">
                {row.tools.map((tool) => {
                  const key = `${row.id}:${tool.name}`;
                  const active = open === key;
                  const clickable = tool.uses.length > 0;
                  const body = (
                    <>
                      <Logo tool={tool} />
                      <span>{tool.name}</span>
                      {clickable ? (
                        <span className="font-mono text-[10.5px] text-faint">{tool.uses.length}</span>
                      ) : null}
                    </>
                  );
                  const style = { "--tool": tint(tool) } as React.CSSProperties;
                  return (
                    <li key={tool.name}>
                      {clickable ? (
                        <button
                          type="button"
                          aria-expanded={active}
                          onClick={() => setOpen(active ? null : key)}
                          className={`tool-chip ${active ? "tool-chip-on" : ""}`}
                          style={style}
                        >
                          {body}
                        </button>
                      ) : (
                        <span className="tool-chip tool-chip-static" style={style}>
                          {body}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              {openTool ? (
                <p className="mt-3 text-[14px] leading-relaxed text-text-soft">
                  <span className="font-medium text-text">{openTool.name}</span> in:{" "}
                  {openTool.uses.map((use, i) => (
                    <span key={use.title}>
                      {i ? ", " : ""}
                      <Link href={use.href} className="link-underline text-accent">
                        {use.title}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : row.proof ? (
                <p className="mt-3 text-[14px] text-text-soft">
                  <span aria-hidden="true" className="text-faint">→ </span>
                  <Link href={row.proof.href} className="link-underline hover:text-accent">
                    {row.proof.text}
                  </Link>
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
