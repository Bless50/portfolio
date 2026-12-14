// ============ INTRODUCTION VIDEO SECTION — RIGHT AFTER HERO ============
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowDown, ArrowUpRight, Play, ShieldCheck } from "lucide-react";

function getEmbedUrl(url: string): string | null {
  if (!url) return null;
  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  // Loom
  const loomMatch = url.match(/loom\.com\/share\/([A-Za-z0-9]+)/);
  if (loomMatch) return `https://www.loom.com/embed/${loomMatch[1]}`;
  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

export function IntroVideoSection() {
  const videoUrl = PERSONAL_INFO.introVideoUrl.trim();
  const embedUrl = getEmbedUrl(videoUrl);
  const isDirectVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(videoUrl);

  return (
    <section
      id="intro-video"
      className="scroll-mt-20 border-t border-border bg-bg py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-10">
            {/* LEFT — CONTEXT & GHL DIRECTORY CTA */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                Introduction video
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-text sm:text-3xl">
                Meet the person behind your workflows &amp; builds.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                A quick walkthrough of how I work as a GoHighLevel Certified Admin and full-stack developer — from mapping client journeys and debugging webhooks to building custom Next.js tools.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {videoUrl && !embedUrl && !isDirectVideo && (
                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Watch Introduction</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={PERSONAL_INFO.ghlDirectoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold ${
                    videoUrl && !embedUrl && !isDirectVideo
                      ? "border-border bg-transparent text-text hover:border-border-strong hover:bg-card-2"
                      : "border-accent bg-accent text-accent-text hover:border-accent-hover hover:bg-accent-hover"
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>GHL Certified Directory</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  href="#work"
                  className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
                >
                  <span>Project Walkthroughs</span>
                  <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* RIGHT — VIDEO PLAYER OR RECORDING-IN-PROGRESS SLOT */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-card-2">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={`${PERSONAL_INFO.name} — Introduction Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : isDirectVideo ? (
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  poster="/profile-studio.jpg"
                  className="h-full w-full object-cover"
                />
              ) : videoUrl ? (
                <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full w-full items-center justify-center"
                >
                  <Image
                    src="/profile-studio.jpg"
                    alt={`${PERSONAL_INFO.name} introduction video preview`}
                    fill
                    className="object-cover object-top opacity-45 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 640px"
                  />
                  <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
                    <span className="inline-flex size-16 items-center justify-center rounded-full border border-accent bg-accent text-accent-text shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/70 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      Watch Introduction Video ↗
                    </span>
                  </div>
                </a>
              ) : (
                <div className="relative flex h-full w-full items-center justify-center">
                  <Image
                    src="/profile-studio.jpg"
                    alt={`${PERSONAL_INFO.name} — introduction video coming soon`}
                    fill
                    className="object-cover object-top opacity-25"
                    sizes="(max-width: 1024px) 100vw, 640px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/30" />
                  <div className="relative z-10 flex max-w-sm flex-col items-center px-6 text-center">
                    <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md">
                      <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px] font-medium text-white/90">
                      <span
                        className="inline-block size-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>Video slot ready · Coming soon</span>
                    </span>
                    <p className="mt-2.5 text-base font-semibold text-white">
                      Personal Introduction Video
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Recording in progress — in the meantime, explore my GoHighLevel project walkthroughs and Certified Admin listing below.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
