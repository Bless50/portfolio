// ============ HOW I WORK SECTION ============
import React from "react";
import { PROCESS_STEPS } from "@/data/portfolioData";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-border bg-bg py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            How I work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl">
            Understand it. Build it. Test it.
          </h2>
        </ScrollReveal>

        <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.number} delayMs={idx * 80}>
              <li className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
                <span className="font-mono text-sm font-semibold text-accent">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
