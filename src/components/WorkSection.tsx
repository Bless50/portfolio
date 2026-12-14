"use client";

// ============ WORK SECTION — FILTERABLE PROJECT GRID ============
import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/portfolioData";
import { ProjectTrack } from "@/types/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowRight } from "lucide-react";

type FilterOption = "all" | ProjectTrack;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "developer", label: "Full-Stack & AI" },
  { id: "va", label: "GoHighLevel & CRM" },
];

export function WorkSection({ showAllLink = true }: { showAllLink?: boolean }) {
  const [activeTrack, setActiveTrack] = useState<FilterOption>("all");

  const filteredProjects =
    activeTrack === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.track === activeTrack);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-border bg-bg py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        {/* Section header */}
        <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
              Selected work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl">
              A closer look at my software &amp; GoHighLevel work.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">
              Payment APIs, AI WhatsApp bots, voice AI receptionists, and multi-stage CRM architectures.
            </p>
          </div>

          {showAllLink && (
            <Link
              href="/work"
              className="tactile-btn inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2 md:self-auto"
            >
              <span>All projects</span>
              <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </Link>
          )}
        </ScrollReveal>

        {/* Clean track filter pills */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by discipline"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeTrack === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTrack(option.id)}
                className={`tactile-btn rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "border-accent bg-accent text-accent-text"
                    : "border-border bg-card text-muted hover:border-border-strong hover:text-text"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Two-column project grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              delayMs={(idx % 2) * 80}
              threshold={0.05}
            >
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
