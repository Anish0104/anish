import Link from "next/link";

/** Section heading for the home page: a small file-style label over the title. */
export default function HomeSectionHead({
  file,
  title,
  sub,
  action,
}: {
  file: string;
  title: string;
  sub?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <p className="font-mono text-[12px] text-accent">{file}</p>
        <h2 className="mt-1.5 text-[28px] font-semibold leading-tight tracking-[-0.03em] text-text sm:text-[34px]">
          {title}
        </h2>
        {sub ? <p className="mt-2 max-w-[60ch] text-[15.5px] text-text-soft">{sub}</p> : null}
      </div>
      {action ? (
        <Link href={action.href} className="link-underline font-mono text-[12.5px] text-accent">
          {action.label} →
        </Link>
      ) : null}
    </div>
  );
}
