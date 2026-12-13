import Link from "next/link";
import { skillGroups } from "@/data/skills";

export default function SkillsSection({
  title = "Skills",
  subtitle = "What I use to build and fix things.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="w-full">
      <div>
        <h2 className="text-[24px] font-semibold tracking-[-0.026em] text-text sm:text-[30px]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1.5 text-[15px] text-muted sm:text-[16px]">
            {subtitle}
          </p>
        ) : null}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface px-6 py-2 shadow-card sm:px-8 sm:py-3">
        <dl className="divide-y divide-border">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-[175px_1fr] sm:items-start sm:gap-6 sm:py-4.5"
            >
              <dt className="pt-0.5 font-semibold text-[14.5px] text-text tracking-tight shrink-0 sm:text-[15px]">
                {group.label}
              </dt>
              <dd className="min-w-0">
                <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center rounded-lg border border-border/80 bg-surface-2 px-3 py-1 font-mono text-[12px] sm:text-[12.5px] font-medium text-text-soft transition-colors duration-150 hover:border-border-strong hover:bg-surface hover:text-text cursor-default"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                {group.usedIn && group.usedIn.length > 0 ? (
                  <p className="mt-2.5 font-mono text-[11.5px] text-faint">
                    Used in{" "}
                    {group.usedIn.map((project, i) => (
                      <span key={project.slug}>
                        {i > 0 ? ", " : ""}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="link-underline text-accent"
                        >
                          {project.title}
                        </Link>
                      </span>
                    ))}
                  </p>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
