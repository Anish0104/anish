import { email, profile, resume } from "@/data/profile";
import HomeSectionHead from "./HomeSectionHead";

export default function ContactSection() {
  const others = profile.links.filter((l) => l.label !== "Email");
  return (
    <div className="rounded-3xl border border-border bg-surface/80 px-6 py-10 text-center shadow-card backdrop-blur-sm sm:px-10 sm:py-14">
      <div className="flex justify-center">
        <HomeSectionHead file="contact.md" title="Say hi" />
      </div>
      <p className="mx-auto mt-3 max-w-[52ch] text-[16px] leading-relaxed text-text-soft">
        I’m looking for full-time ML and AI engineering roles starting after May 2027. The fastest way to reach me is
        email.
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white shadow-card transition-transform hover:-translate-y-0.5 dark:text-[#15161a]"
      >
        {email}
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
    </div>
  );
}
