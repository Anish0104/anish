import { email, profile } from "@/data/profile";
import CompanionSurface from "@/components/companion/CompanionSurface";
import Badges from "@/components/companion/Badges";
import CompanionToggle from "@/components/companion/CompanionToggle";

export default function SiteFooter() {
  const github = profile.links.find((l) => l.label === "GitHub");
  const linkedin = profile.links.find((l) => l.label === "LinkedIn");

  return (
    <footer className="relative mt-24 border-t border-border py-8 sm:mt-28">
      <CompanionSurface id="footer" kind="footer" height={78} offset={12} />
      <div className="flex flex-col gap-3 text-[13.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px]">
          <a href={`mailto:${email}`} className="link-underline text-accent">
            {email}
          </a>
          {github ? (
            <>
              <span aria-hidden="true" className="text-faint">·</span>
              <a
                href={github.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline text-muted hover:text-accent"
              >
                GitHub
              </a>
            </>
          ) : null}
          {linkedin ? (
            <>
              <span aria-hidden="true" className="text-faint">·</span>
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline text-muted hover:text-accent"
              >
                LinkedIn
              </a>
            </>
          ) : null}
        </div>
        <div className="flex items-center gap-4">
          <Badges />
          <CompanionToggle />
          <p className="font-mono text-[12px]">© 2026 Anish Shirodkar</p>
        </div>
      </div>
    </footer>
  );
}
