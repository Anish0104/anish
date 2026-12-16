import { email, profile, resume } from "@/data/profile";
import PosterHead from "./PosterHead";

export default function LetsBuild() {
  const others = profile.links.filter((l) => l.label !== "Email");
  return (
    <PosterHead eyebrow="Contact" title="Let’s build something" sub="Open to full-time ML and AI engineering roles after May 2027. Email is the fastest way to reach me.">
      <a
        href={`mailto:${email}`}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-text px-7 py-3.5 text-[15px] font-semibold text-bg shadow-lift transition-transform hover:-translate-y-0.5"
      >
        {email}
        <span aria-hidden="true">→</span>
      </a>
      <p className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[13px]">
        {others.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer noopener" className="link-underline text-accent">
            {l.label} ↗
          </a>
        ))}
        {resume.available ? (
          <a href={resume.path} target="_blank" rel="noopener noreferrer" className="link-underline text-accent">
            Resume ↗
          </a>
        ) : null}
      </p>
    </PosterHead>
  );
}
