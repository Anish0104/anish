import Link from "next/link";
import { spineColors } from "@/data/shelf";
import PosterHead from "./PosterHead";
import PaintedDesk from "@/components/PaintedDesk";

function Mark({ href, color, children }: { href: string; color?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="mark-link font-semibold underline decoration-2 underline-offset-[3px] transition-opacity hover:opacity-80"
      style={{ "--mark": color ?? "var(--accent)" } as React.CSSProperties}
    >
      {children}
    </Link>
  );
}

export default function AFewWords() {
  return (
    <>
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
      <div>
        <PosterHead eyebrow="About" title="A few words" align="left" />
        <div className="mt-6 max-w-[62ch] space-y-4 text-pretty text-[16.5px] leading-[1.75] text-text-soft sm:text-[17.5px]">
          <p>
            I’m in the second year of an MS in Computer Science at Rutgers, graduating in May 2027. I’m a research
            assistant at Rutgers’ Office of Advanced Research Computing, where I fine-tune{" "}
            <Mark href="/research">BEHRT</Mark>, a transformer for patient histories, to predict blood-pressure control,
            and I’m co-authoring the manuscript.
          </p>
          <p>
            Outside the lab I build things that answer questions from documents and data.{" "}
            <Mark href="/projects/margin" color={spineColors.margin}>Margin</Mark> answers Rutgers policy questions with
            cited passages and says so when the documents don’t cover it. With hackathon teams I’ve won 1st place at
            Rutgers HealthHack with <Mark href="/projects/cerevia" color={spineColors.cerevia}>Cerevia</Mark> and Best Use
            of Science at NASA Space Apps with{" "}
            <Mark href="/projects/oxyflame" color={spineColors.oxyflame}>Oxyflame</Mark>.
          </p>
          <p>I’ve also been a teaching assistant for CS 205 and CS 210.</p>
        </div>
      </div>
      <PaintedDesk />
    </div>

    {/* the line on the sign in the painting */}
    <figure className="mx-auto mt-20 max-w-[40rem] text-center sm:mt-24">
      <svg viewBox="0 0 48 36" width="44" height="33" aria-hidden="true" className="mx-auto text-faint">
        <path fill="currentColor" d="M0 36V22C0 9 7 2 19 0l2 5C14 7 10 12 10 18h9v18H0Zm27 0V22C27 9 34 2 46 0l2 5c-7 2-11 7-11 13h9v18H27Z" />
      </svg>
      <blockquote className="mt-5 text-pretty text-[24px] font-medium italic leading-snug tracking-[-0.015em] text-text-soft sm:text-[32px]">
        “Always a work in progress.”
      </blockquote>
    </figure>
    </>
  );
}
