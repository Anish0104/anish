import { toolIcons } from "@/lib/tool-icons";
import type { Tool } from "@/data/toolkit";
import type { ToolUse } from "@/lib/toolkit-usage";

type TileTool = Tool & { uses: ToolUse[] };

function Tile({ tool }: { tool: TileTool }) {
  const icon = tool.icon ? toolIcons[tool.icon] : undefined;
  const black = icon?.hex.toLowerCase() === "#000000";
  const hex = icon?.hex ?? "#000000";
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const veryDark = !black && 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
  const title = tool.uses.length
    ? `${tool.name}: used in ${tool.uses.map((u) => u.title).join(", ")}`
    : tool.name;
  return (
    <li className="toolkit-tile" title={title}>
      <span className="toolkit-icon">
        {icon ? (
          <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill={black ? "currentColor" : icon.hex} className={veryDark ? "tool-logo-dark" : ""}>
            <path d={icon.path} />
          </svg>
        ) : (
          <span className="font-mono text-[13px] font-bold">{tool.monogram}</span>
        )}
      </span>
      <span className="toolkit-name">{tool.name}</span>
    </li>
  );
}

/**
 * Two rows of tool tiles drifting in opposite directions. Each list is
 * rendered twice so the loop is seamless; the copy is hidden from screen
 * readers. With reduced motion the rows sit still and wrap.
 */
export default function ToolkitTiles({ rows }: { rows: TileTool[][] }) {
  return (
    <div className="toolkit-marquee mt-10">
      {rows.map((tools, i) => (
        <div key={i} className={`toolkit-track ${i % 2 ? "toolkit-track-reverse" : ""}`}>
          <ul className="toolkit-list">
            {tools.map((t) => (
              <Tile key={t.name} tool={t} />
            ))}
          </ul>
          <ul className="toolkit-list toolkit-copy" aria-hidden="true">
            {tools.map((t) => (
              <Tile key={t.name} tool={t} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
