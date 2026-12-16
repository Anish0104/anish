import Image from "next/image";
import Link from "next/link";
import { photo } from "@/data/profile";
import { spineColors } from "@/data/shelf";
import HomeSectionHead from "./HomeSectionHead";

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
    <div className="grid gap-8 md:grid-cols-[1fr_200px] md:gap-12">
      <div>
        <HomeSectionHead file="about.md" title="A few words" />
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
      <Image
        src={photo.path}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="200px"
        className="hidden h-auto w-[200px] self-end rounded-2xl shadow-card md:block"
      />
    </div>
  );
}
