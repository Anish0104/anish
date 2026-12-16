import GravityLetters from "@/components/ui/gravity-letters";
import { profile, roles } from "@/data/profile";
import CompanionSurface from "@/components/companion/CompanionSurface";

/**
 * The opening screen: the breakable headline, the roles line and a cue to
 * scroll, over soft watercolour bands.
 */
export default function Hero() {
  return (
    <section className="hero-open relative isolate flex min-h-[calc(100svh-7rem)] flex-col items-center justify-center pb-16 text-center lg:min-h-[calc(100svh-4rem)]">
      <div className="hero-wash" aria-hidden="true" data-decorative="">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <filter id="brush" x="-10%" y="-20%" width="120%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="3" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="38" />
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>
          <g filter="url(#brush)">
            <path className="wash-band wash-rose" d="M-40 150 C 200 90, 420 170, 640 120 S 1000 60, 1240 140 L 1240 330 C 980 380, 760 300, 520 350 S 120 380, -40 330 Z" />
            <path className="wash-band wash-peach" d="M-40 360 C 220 320, 460 400, 700 350 S 1040 300, 1240 370 L 1240 520 C 1000 560, 760 500, 520 540 S 160 560, -40 520 Z" />
            <path className="wash-band wash-lilac" d="M-40 540 C 240 500, 520 580, 760 530 S 1060 490, 1240 560 L 1240 720 C 980 760, 700 700, 460 740 S 120 760, -40 720 Z" />
          </g>
        </svg>
        <div className="hero-dots" />
      </div>

      {/* Decorative to Mini Anish's map, so the canvas doesn't wall off the space under the letters. */}
      <div className="w-full" data-decorative="">
      <GravityLetters
        text={profile.headline}
        align="center"
        className="h-[clamp(130px,19vw,220px)] w-full text-[clamp(54px,10.5vw,132px)] font-bold tracking-[-0.045em] text-text"
      />
      </div>

      {/* Below the letters' landing zone, so a broken headline never lands on it.
          Mini Anish walks along the top of this line. */}
      <div className="relative mt-6 w-full">
      <CompanionSurface id="hero" height={64} offset={2} bleed={false} />
      <p className="flex w-full flex-col items-center justify-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.3em] text-text-soft sm:flex-row sm:gap-4 sm:text-[15px]">
        {roles.map((role, i) => (
          <span key={role} className="flex items-center gap-4">
            {i ? (
              <span aria-hidden="true" className="hidden text-faint sm:inline">
                |
              </span>
            ) : null}
            <span>{role}</span>
          </span>
        ))}
      </p>
      </div>

      <a href="#a-few-words" className="hero-explore">
        <span>Explore</span>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
