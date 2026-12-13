import Link from "next/link";
import { profile, resume } from "@/data/profile";
import DeskIllustration from "./DeskIllustration";

export default function Hero() {
  return (
    <section className="mt-10 grid grid-cols-1 items-center gap-9 sm:mt-12 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
      <div>
        <h1 className="text-balance text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-text sm:text-[42px] lg:text-[50px]">
          {profile.headline}
        </h1>

        <p className="mt-5 max-w-[50ch] text-pretty text-[16.5px] leading-[1.6] text-text-soft sm:text-[18px]">
          {profile.intro}
        </p>

        <p className="mt-3.5">
          <Link
            href="/projects/cerevia"
            className="group inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1 font-mono text-[12px] font-medium text-accent transition-all hover:border-accent hover:bg-accent/15"
          >
            <span>1st Place, Sevaro Track · Rutgers Health Hack 2026</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </p>

        <p className="mt-3 text-[15px] text-muted sm:text-[16px]">{profile.location}</p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {profile.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {})}
              className="link-underline inline-flex items-center gap-1.5 font-mono text-[13px] text-accent"
            >
              {link.label}
              <span aria-hidden="true" className="text-[10px]">↗</span>
            </a>
          ))}

          {resume.available ? (
            <a
              href={resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 font-mono text-[13px] text-accent"
            >
              View resume
              <span aria-hidden="true" className="text-[10px]">↗</span>
            </a>
          ) : null}
        </div>

        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href="/about"
            className="link-underline inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted transition-colors hover:text-accent"
          >
            About me &amp; my toolkit
            <span aria-hidden="true" className="text-[10px]">↗</span>
          </Link>
          <Link
            href="/misc"
            className="link-underline inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted transition-colors hover:text-accent"
          >
            Books &amp; art
            <span aria-hidden="true" className="text-[10px]">↗</span>
          </Link>
        </p>
      </div>

      <div>
        <DeskIllustration className="mx-auto w-full max-w-[380px] text-text lg:max-w-none" />
      </div>
    </section>
  );
}
