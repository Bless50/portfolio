// ============ SERVICES SECTION — WHAT I CAN HELP WITH ============
import React from "react";
import Link from "next/link";
import { SERVICES_LIST, PERSONAL_INFO } from "@/data/portfolioData";
import { ServiceItem } from "@/types/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  ArrowUpRight,
  Globe,
  Layers,
  Link2,
  PhoneCall,
  Repeat,
  ShieldCheck,
} from "lucide-react";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "globe":
      return <Globe className="h-4 w-4" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-4 w-4" aria-hidden="true" />;
    case "phone":
      return <PhoneCall className="h-4 w-4" aria-hidden="true" />;
    case "link":
      return <Link2 className="h-4 w-4" aria-hidden="true" />;
    case "repeat":
      return <Repeat className="h-4 w-4" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-border bg-bg py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            What I can help with
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl">
            The platform, the CRM workflows and the ongoing support.
          </h2>
        </ScrollReveal>

        {/* 3x2 service cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, idx) => (
            <ScrollReveal key={service.title} delayMs={(idx % 3) * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card-2 text-accent">
                  <ServiceIcon name={service.iconName} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-text">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Inline CTA strip matching reference */}
        <ScrollReveal className="mt-6">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="text-lg font-semibold text-text">
                Which part of your stack or CRM needs attention?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Whether you need a custom Next.js application, a GoHighLevel Custom Objects build, or an AI receptionist wired into your calendar, let&apos;s map it out.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="#contact"
                className="tactile-btn inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Njoh_Bless_CV.pdf"
                className="tactile-btn inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
              >
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
