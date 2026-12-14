// ============ HERO — BENTO PROFILE + HEADLINE + TOOLS + WORKFLOW STRIP ============
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PERSONAL_INFO,
  TOOL_STACK,
  HERO_PILLARS,
  WORKFLOW_EXAMPLE_STEPS,
} from "@/data/portfolioData";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Code2,
  FileText,
  MessageCircle,
  Workflow,
} from "lucide-react";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function PillarIcon({ name }: { name: "code" | "workflow" | "bot" }) {
  if (name === "code") return <Code2 className="h-4 w-4" aria-hidden="true" />;
  if (name === "workflow")
    return <Workflow className="h-4 w-4" aria-hidden="true" />;
  return <Bot className="h-4 w-4" aria-hidden="true" />;
}

export function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-20 bg-bg pt-4 pb-12 sm:pt-6 md:pb-16"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        {/* ============ TOP BENTO GRID (PROFILE LEFT + HERO/TOOLS RIGHT) ============ */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[340px_1fr] xl:grid-cols-[360px_1fr]">
          {/* LEFT PROFILE CARD */}
          <aside className="animate-entry flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex flex-1 flex-col">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl border border-border bg-card-2 lg:aspect-auto lg:min-h-[360px] lg:flex-1">
                <Image
                  src="/profile-studio.jpg"
                  alt={`${PERSONAL_INFO.name} — portrait`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 360px"
                  priority
                />
              </div>

              <div className="mt-5 text-center">
                <p className="text-lg font-semibold tracking-tight text-text">
                  {PERSONAL_INFO.name}
                </p>
                <p className="mt-1 text-sm text-muted">
                  GoHighLevel Certified Admin &amp; Developer
                </p>
              </div>
            </div>

            {/* Social / Quick links */}
            <div className="flex items-center justify-center gap-3 border-t border-border pt-5">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="tactile-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-card-2 text-muted hover:border-accent hover:text-accent"
              >
                <LinkedInIcon />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="tactile-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-card-2 text-muted hover:border-accent hover:text-accent"
              >
                <GitHubIcon />
              </a>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="Message on WhatsApp"
                className="tactile-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-card-2 text-muted hover:border-accent hover:text-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Njoh_Bless_CV.pdf"
                aria-label="Download CV (PDF)"
                title="Download CV (PDF)"
                className="tactile-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-card-2 text-muted hover:border-accent hover:text-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </aside>

          {/* RIGHT STACKED COLUMN: MAIN INTRO + TOOLS MARQUEE */}
          <div className="flex min-w-0 flex-col gap-5">
            {/* MAIN INTRO CARD */}
            <div className="animate-entry animate-entry-d1 flex flex-1 flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent sm:text-sm sm:normal-case sm:tracking-[0.02em]">
                  {PERSONAL_INFO.eyebrow}
                </p>

                <h1 className="mt-4 max-w-[20ch] text-[clamp(2.1rem,4vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.035em] text-text">
                  I build and manage{" "}
                  <span className="text-accent">
                    web platforms, CRMs and AI agents.
                  </span>
                </h1>

                <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-muted sm:text-[17px]">
                  {PERSONAL_INFO.heroSummary}
                </p>

                {/* Availability lines */}
                <div className="mt-6 space-y-1.5 text-sm">
                  <p className="flex items-center gap-2.5 font-medium text-text">
                    <span
                      className="inline-block size-2 shrink-0 rounded-full bg-success"
                      aria-hidden="true"
                    />
                    <span>{PERSONAL_INFO.availability}</span>
                  </p>
                  <p className="pl-[18px] text-xs text-muted sm:text-sm">
                    {PERSONAL_INFO.timezoneNote}
                  </p>
                </div>
              </div>

              {/* Action buttons & quick text links */}
              <div className="mt-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="#work"
                    className="tactile-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-accent bg-accent px-6 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
                  >
                    <span>Explore my projects</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="#contact"
                    className="tactile-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-transparent px-6 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
                  >
                    <span>Discuss a role or project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted sm:text-sm">
                  <a
                    href={PERSONAL_INFO.ghlDirectoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent transition-opacity hover:opacity-80"
                  >
                    <span>GHL Certified Directory</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-text"
                  >
                    <span>Message me on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </a>
                  <a
                    href={PERSONAL_INFO.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Njoh_Bless_CV.pdf"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-text"
                  >
                    <span>Download CV (PDF)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* TOOLS MARQUEE CARD */}
            <div className="animate-entry animate-entry-d2 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:px-8">
              <h2 className="text-[1.0625rem] font-semibold text-text">
                Tools I work with
              </h2>
              <p className="mt-1 text-sm text-muted">
                Next.js, Supabase, and GoHighLevel are my core platforms, connected cleanly to the tools teams rely on daily.
              </p>

              <div className="tools-marquee relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="tools-marquee-track gap-2.5">
                  {[...TOOL_STACK, ...TOOL_STACK].map((tool, idx) => (
                    <span
                      key={`${tool}-${idx}`}
                      aria-hidden={idx >= TOOL_STACK.length}
                      className="inline-flex shrink-0 items-center rounded-lg border border-border bg-card-2 px-3.5 py-2 font-mono text-xs font-medium text-text"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ 3-PILLAR VALUE STRIP ============ */}
        <div className="accent-top-rule animate-entry animate-entry-d3 mt-5 rounded-2xl border border-border bg-card">
          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex items-start justify-between gap-4 p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card-2 text-accent">
                    <PillarIcon name={pillar.iconName} />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-text">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium text-muted">
                  {pillar.number}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ============ 5-STEP WORKFLOW EXAMPLE CARD ============ */}
        <div className="animate-entry animate-entry-d4 mt-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            A lead &amp; platform workflow example
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-text sm:text-[1.75rem]">
            From the first inquiry to the next step.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            Every business has its own flow. Here is how I connect web capture, AI qualification, and GoHighLevel CRM automation end-to-end.
          </p>

          <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {WORKFLOW_EXAMPLE_STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-xl border border-border bg-card-2 p-4"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  {step.number}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-text">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
