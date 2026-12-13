import Link from "next/link";
import { profile } from "@/data/profile";
import SiteNav from "./SiteNav";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="pt-10 sm:pt-14">
      <div className="flex items-start justify-between gap-3 sm:gap-8">
        <div className="min-w-0">
          <Link
            href="/"
            className="font-display text-[clamp(23px,7.2vw,28px)] font-semibold leading-none tracking-[-0.032em] sm:text-[36px]"
          >
            {profile.name.split(" ").map((word, i, all) =>
              i === all.length - 1 ? (
                <span key={word} data-companion-home="">
                  {word}
                </span>
              ) : (
                <span key={word}>{word} </span>
              )
            )}
          </Link>
        </div>
        <div className="shrink-0 pt-1.5 sm:pt-0">
          <ThemeToggle />
        </div>
      </div>
      <SiteNav />
    </header>
  );
}
