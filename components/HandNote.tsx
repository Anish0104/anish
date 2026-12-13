/**
 * A handwritten margin note in the Caveat face, with a small drawn arrow.
 * Decorative only: hidden from screen readers and on small screens.
 */
export default function HandNote({
  children,
  arrow = "down",
  className = "",
}: {
  children: React.ReactNode;
  arrow?: "down" | "left" | "right" | "down-left" | "down-right";
  className?: string;
}) {
  const paths: Record<string, string> = {
    down: "M8 2 C 14 12, 14 22, 10 34 M4 28 L10 35 L15 28",
    "down-right": "M6 2 C 10 16, 18 26, 30 32 M22 34 L31 33 L30 24",
    "down-left": "M30 2 C 26 16, 18 26, 6 32 M6 24 L5 33 L14 34",
    left: "M38 10 C 28 4, 16 6, 4 14 M10 7 L3 14 L11 19",
    right: "M2 10 C 12 4, 24 6, 36 14 M30 7 L37 14 L29 19",
  };
  const horizontal = arrow === "left" || arrow === "right";
  const svg = (
    <svg
      width={horizontal ? 42 : 36}
      height={horizontal ? 22 : 38}
      viewBox={horizontal ? "0 0 42 22" : "0 0 36 38"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={paths[arrow]} />
    </svg>
  );
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none hidden select-none items-center gap-1 font-hand text-[22px] leading-none text-accent md:inline-flex ${
        horizontal ? "flex-row" : "flex-col"
      } ${className}`}
    >
      {arrow === "left" ? svg : null}
      <span className="whitespace-nowrap">{children}</span>
      {arrow !== "left" ? svg : null}
    </span>
  );
}
