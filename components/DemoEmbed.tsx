"use client";

import { useEffect, useState } from "react";

/**
 * A live demo inside the project page.
 *
 * Nothing loads until the visitor asks for it, so a free-tier server is not
 * woken by every page view. A server that sleeps gets a waking-up message,
 * and an "open in a new tab" link is always there in case the frame stays
 * blank (a host can refuse to be embedded).
 */
export default function DemoEmbed({
  url,
  title,
  sleeps = false,
}: {
  url: string;
  title: string;
  /** True for hosts that spin down when idle, such as Render's free tier. */
  sleeps?: boolean;
}) {
  const [phase, setPhase] = useState<"idle" | "loading" | "ready" | "slow">("idle");

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = window.setTimeout(() => setPhase("slow"), sleeps ? 60000 : 15000);
    return () => window.clearTimeout(timer);
  }, [phase, sleeps]);

  return (
    <section aria-label={`Live demo of ${title}`} className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-mono text-[11px] uppercase tracking-label text-muted">Try it here</h2>
        <a
          href={url}
          target="_blank"
          rel="noreferrer noopener"
          className="link-underline font-mono text-[12.5px] text-accent"
        >
          Open in a new tab ↗
        </a>
      </div>
      <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-2">
        {phase === "idle" ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="max-w-[44ch] text-[15px] text-text-soft">
              Use the real {title} without leaving this page.
            </p>
            <button
              type="button"
              onClick={() => setPhase("loading")}
              className="rounded-full bg-text px-5 py-2.5 font-mono text-[12.5px] text-bg transition-opacity hover:opacity-85"
            >
              Load live demo
            </button>
            {sleeps ? (
              <p className="max-w-[46ch] text-[12.5px] text-muted">
                It runs on a free server that sleeps when idle, so the first load can take up to a minute.
              </p>
            ) : null}
          </div>
        ) : (
          <>
            <iframe
              src={url}
              title={`${title} live demo`}
              className="h-full w-full border-0 bg-white"
              loading="lazy"
              allow="clipboard-write"
              onLoad={() => setPhase("ready")}
            />
            {phase !== "ready" ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface/90 p-6 text-center">
                {phase === "loading" ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent"
                    />
                    <p className="text-[15px] text-text">
                      {sleeps ? "Waking up the server…" : "Loading the demo…"}
                    </p>
                    {sleeps ? (
                      <p className="max-w-[44ch] text-[12.5px] text-muted">
                        Free hosting sleeps when nobody is using it. This usually takes 30 to 60 seconds.
                      </p>
                    ) : null}
                  </>
                ) : (
                  <>
                    <p className="text-[15px] text-text">Still not here?</p>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline font-mono text-[12.5px] text-accent"
                    >
                      Open {title} in a new tab ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => setPhase("ready")}
                      className="font-mono text-[12px] text-muted underline underline-offset-4"
                    >
                      Hide this message
                    </button>
                  </>
                )}
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
