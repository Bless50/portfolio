// ============ PROJECT DETAIL PAGE ============
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolioData";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";

// ============ STATIC PARAMS — PRE-RENDER ALL PROJECT PAGES ============
export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

// ============ DYNAMIC METADATA ============
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — ${PERSONAL_INFO.name}`,
    description: project.tagline,
  };
}

// ============ PAGE COMPONENT ============
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const isVA = project.track === "va";
  const tools = isVA && project.toolsUsed ? project.toolsUsed : project.tags;

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar />

      <main className="flex-1 py-10 md:py-16">
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
          {/* Back link */}
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All projects</span>
          </Link>

          {/* Header block */}
          <div className="mt-6 max-w-3xl animate-entry">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.tagline}
            </p>
            <p className="mt-2 text-sm font-medium text-accent">
              {isVA
                ? "GoHighLevel & AI automation project"
                : "Full-stack & AI software project"}
            </p>
          </div>

          {/* 2-Column Content Grid */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            {/* LEFT COLUMN: Thumbnail + Intro Video Card + Tools Used */}
            <div className="space-y-6 animate-entry animate-entry-d1">
              <figure className="overflow-hidden rounded-2xl border border-border bg-card p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-card-2">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 580px"
                    priority
                  />
                </div>
              </figure>

              {project.videoUrl && (
                <section className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                    Introductory video
                  </p>
                  <h2 className="mt-1.5 text-lg font-semibold text-text">
                    Watch the workflow walkthrough
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Recorded walkthrough showing how the GoHighLevel triggers, data mapping, and follow-ups work together live.
                  </p>
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn mt-4 inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Watch Introductory Video</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </section>
              )}

              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-sm font-semibold text-text">
                  {isVA ? "Tools & skills used" : "Stack & technologies"}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-lg border border-border bg-card-2 px-3 py-1.5 font-mono text-xs text-text"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-btn inline-flex items-center gap-1.5 rounded-full border border-border bg-card-2 px-4 py-2 text-xs font-semibold text-text hover:border-accent hover:text-accent"
                      >
                        <span>View live / repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && project.githubUrl !== project.liveUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-btn inline-flex items-center gap-1.5 rounded-full border border-border bg-card-2 px-4 py-2 text-xs font-semibold text-text hover:border-accent hover:text-accent"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Case Study / Workflow Breakdown */}
            <div className="space-y-6 animate-entry animate-entry-d2">
              {!isVA && project.caseStudy && (
                <>
                  <DetailCard label="The problem" content={project.caseStudy.problem} />
                  <DetailCard label="What I built" content={project.caseStudy.solution} />
                  <DetailCard
                    label="Technical rationale"
                    content={project.caseStudy.rationale}
                  />
                  <DetailCard label="Outcome & impact" content={project.caseStudy.impact} />
                </>
              )}

              {isVA && (
                <>
                  {project.projectBrief && (
                    <DetailCard label="The challenge" content={project.projectBrief} />
                  )}

                  {project.workflowHighlights && (
                    <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                      <h2 className="text-lg font-semibold text-text">
                        What I set up
                      </h2>
                      <ul className="mt-4 space-y-3.5">
                        {project.workflowHighlights.map((step, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-[15px] leading-relaxed text-muted"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {project.outcome && (
                    <DetailCard label="The outcome" content={project.outcome} />
                  )}
                </>
              )}
            </div>
          </div>

          {/* HOW IT WORKS NUMBERED FLOW */}
          {project.howItWorks && project.howItWorks.length > 0 && (
            <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-text">
                How it works
              </h2>
              <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {project.howItWorks.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-border bg-card-2 p-4"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-bold text-accent"
                    >
                      {idx + 1}
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-text">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* BOTTOM CTA CARD */}
          <section className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-text sm:text-2xl">
                Need something like this?
              </h2>
              <p className="mt-1.5 text-sm text-muted sm:text-base">
                Tell me how your business or product works and what you want to build or automate.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#contact"
                className="tactile-btn inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-6 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
              >
                <span>Discuss a similar project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="tactile-btn inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-6 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
              >
                <span>Browse all work</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// ============ DETAIL CARD SUB-COMPONENT ============
function DetailCard({ label, content }: { label: string; content: string }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
      <h2 className="text-lg font-semibold text-text">{label}</h2>
      <p className="mt-3 text-[15px] leading-[1.75] text-muted">{content}</p>
    </section>
  );
}
