// ============ PROJECT CARD — CLEAN BENTO CARD ============
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/portfolio";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div>
        {/* Thumbnail frame */}
        <Link
          href={`/work/${project.id}`}
          className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-card-2"
        >
          <Image
            src={project.thumbnail}
            alt={`${project.title} — ${project.tagline}`}
            fill
            className="project-image object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {project.videoUrl && (
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Play className="h-3 w-3 fill-current text-accent" aria-hidden="true" />
              <span>Video walkthrough</span>
            </span>
          )}
        </Link>

        {/* Category + year eyebrow */}
        <div className="mt-5 flex items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.02em] text-accent">
            {project.category}
          </p>
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>

        {/* Title */}
        <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text">
          <Link
            href={`/work/${project.id}`}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        {/* Tagline */}
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>

        {/* Problem highlight */}
        <p className="mt-3 text-sm leading-relaxed text-muted">
          <span className="font-semibold text-text">The problem:</span>{" "}
          {project.problemSummary}
        </p>
      </div>

      {/* Action pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-1">
        <Link
          href={`/work/${project.id}`}
          aria-label={`Read case study for ${project.title}`}
          className="tactile-btn inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-border-strong hover:bg-card-2"
        >
          <span>See how it works</span>
          <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        </Link>

        {project.videoUrl && (
          <a
            href={project.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch introductory video for ${project.title}`}
            className="tactile-btn inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent-soft px-4 py-2 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-accent-text"
          >
            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
            <span>Intro video</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
