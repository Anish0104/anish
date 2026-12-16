/** Section heading: a small spaced label over a big poster-type title. */
export default function PosterHead({
  eyebrow,
  title,
  sub,
  align = "center",
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  children?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={center ? "text-center" : ""}>
      <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-faint">{eyebrow}</p>
      <h2 className="mt-2 font-poster text-[30px] uppercase leading-[1.05] tracking-[0.03em] text-text sm:text-[40px]">
        {title}
      </h2>
      {sub ? <p className={`mt-3 text-[15.5px] text-text-soft ${center ? "mx-auto max-w-[56ch]" : "max-w-[60ch]"}`}>{sub}</p> : null}
      {children}
    </div>
  );
}
