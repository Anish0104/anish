import Link from "next/link";

type Highlight = {
  big: string;
  small: string;
  href: string;
  tone: "sun" | "mint" | "sky" | "peach";
  tilt: string;
};

const highlights: Highlight[] = [
  {
    big: "1st Place",
    small: "Rutgers HealthHack 2026, Sevaro track · Cerevia",
    href: "/projects/cerevia",
    tone: "sun",
    tilt: "-1.5deg",
  },
  {
    big: "Best Use of Science",
    small: "NASA Space Apps Challenge 2026, NYC · Oxyflame",
    href: "/projects/oxyflame",
    tone: "mint",
    tilt: "1deg",
  },
  {
    big: "0.728 AUC-ROC",
    small: "BEHRT model predicting blood-pressure control",
    href: "/research",
    tone: "sky",
    tilt: "-0.75deg",
  },
  {
    big: "~90% vs. 52%",
    small: "coverage after a regime shift: adaptive conformal vs. split conformal",
    href: "/research",
    tone: "peach",
    tilt: "1.5deg",
  },
];

const toneClass = {
  sun: "sticker-sun",
  mint: "sticker-mint",
  sky: "sticker-sky",
  peach: "sticker-peach",
};

export default function HomeHighlights() {
  return (
    <section aria-label="Highlights" className="relative mt-14 sm:mt-16">
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h) => (
          <li key={h.big}>
            <Link
              href={h.href}
              data-cursor="see it"
              className={`sticker ${toneClass[h.tone]} flex h-full flex-col rounded-2xl px-4 py-4`}
              style={{ rotate: h.tilt }}
            >
              <span className="font-display text-[23px] font-bold leading-[1.1] tracking-[-0.02em]">
                {h.big}
              </span>
              <span className="mt-1.5 text-[13.5px] leading-snug opacity-80">{h.small}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
