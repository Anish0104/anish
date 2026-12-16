/**
 * The home-page project shelf: which projects stand on it, in order, and each
 * spine's colour, picked by eye from that project's own screenshot. Every
 * colour keeps white text at 4.5:1 contrast or better.
 */
export const shelf: { slug: string; color: string }[] = [
  { slug: "margin", color: "#a8343a" },
  { slug: "cerevia", color: "#2a6b5e" },
  { slug: "agent-evaluation-platform", color: "#2f6b3a" },
  { slug: "semantic-search", color: "#2f58b0" },
  { slug: "oxyflame", color: "#1f3a6b" },
  { slug: "prism", color: "#36524a" },
  { slug: "aci-regime-shifts", color: "#b04a2c" },
];

export const spineColors: Record<string, string> = {
  margin: "#a8343a",
  cerevia: "#2a6b5e",
  "agent-evaluation-platform": "#2f6b3a",
  "semantic-search": "#2f58b0",
  oxyflame: "#1f3a6b",
  prism: "#36524a",
  breakframe: "#9a5a12",
  "aci-regime-shifts": "#b04a2c",
  "tracking-through-occlusion": "#1f6466",
  vouch: "#5b45a8",
  skillgap: "#2d3e8c",
  vtrack: "#7d6512",
  redirectiq: "#7a3e8c",
  "sunspot-transformer": "#96561a",
};
