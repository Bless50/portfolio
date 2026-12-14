// ============ ABOUT SECTION ============
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Experience } from "@/components/Experience";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowUpRight, Award, MapPin } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border bg-bg py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* ============ LEFT — COPY, CTAS & EXPERIENCE ============ */}
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
              About me
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl">
              The person building your platform &amp; automations.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#contact"
                className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-accent bg-accent px-6 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
              >
                <span>Discuss a role or project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-transparent px-6 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
              >
                <span>View my CV</span>
              </a>
            </div>

            {/* Professional Experience & Education card */}
            <Experience />
          </ScrollReveal>

          {/* ============ RIGHT — PORTRAIT & CREDENTIAL CARD ============ */}
          <ScrollReveal delayMs={100} className="lg:sticky lg:top-24">
            <figure className="overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-border bg-card-2">
                <Image
                  src="/profile-studio.jpg"
                  alt={`${PERSONAL_INFO.fullName} — Full-Stack Developer and GoHighLevel Specialist`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 440px"
                />
              </div>

              <figcaption className="mt-5 space-y-4">
                <div>
                  <p className="text-lg font-semibold text-text">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="text-sm text-muted">{PERSONAL_INFO.title}</p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 border-t border-border pt-4 text-sm text-muted">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <a
                      href={PERSONAL_INFO.ghlDirectoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-text"
                    >
                      <span>GoHighLevel Certified Admin Directory</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
