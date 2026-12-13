import Link from "next/link";
import { profile, resume } from "@/data/profile";
import DeskIllustration, { CAN_IMAGE_PATH } from "./DeskIllustration";
import GravityLetters from "@/components/ui/gravity-letters";
import HandNote from "./HandNote";

export default function Hero() {
  return (
    <section className="mt-10 grid grid-cols-1 items-center gap-9 sm:mt-12 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
      <div>
        <div className="relative">
          <HandNote arrow="down-left" className="absolute -top-11 left-[15rem] rotate-[4deg] lg:left-[19rem]">
            click me, I break
          </HandNote>
          <GravityLetters
          text={profile.headline}
          className="font-display text-balance text-[38px] font-bold leading-[1.05] tracking-[-0.035em] text-text sm:text-[48px] lg:text-[58px]"
          />
        </div>

        <p className="mt-5 max-w-[50ch] text-pretty text-[16.5px] leading-[1.6] text-text-soft sm:text-[18px]">
          {profile.intro}
        </p>

        <p className="mt-4 text-[15px] text-muted sm:text-[16px]">{profile.location}</p>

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
        <DeskIllustration
          className="mx-auto w-full max-w-[380px] text-text lg:max-w-none"
          canImage={CAN_IMAGE_PATH}
        />
      </div>
    </section>
  );
}
