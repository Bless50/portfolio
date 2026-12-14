// ============ EXPERIENCE, CERTIFICATIONS & EDUCATION CARD ============
import React from "react";
import {
  EXPERIENCES,
  EDUCATION_LIST,
  CERTIFICATIONS_LIST,
} from "@/data/portfolioData";

export function Experience() {
  return (
    <div
      id="experience"
      className="scroll-mt-24 mt-8 rounded-2xl border border-border bg-card p-6 sm:p-7"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
        Professional experience
      </p>

      <div className="mt-5 divide-y divide-border">
        {EXPERIENCES.map((exp) => (
          <div key={exp.period + exp.role} className="py-4 first:pt-0 last:pb-0">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-base font-semibold text-text">{exp.company}</h3>
              <span className="font-mono text-xs text-muted">{exp.period}</span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-accent">
              {exp.role} · {exp.location}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {exp.summary}
            </p>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="mt-6 border-t border-border pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          Certifications
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {CERTIFICATIONS_LIST.map((cert) => (
            <li
              key={cert}
              className="rounded-lg border border-border bg-card-2 px-3 py-1.5 text-xs font-medium text-text"
            >
              {cert}
            </li>
          ))}
        </ul>
      </div>

      {/* Education */}
      <div className="mt-6 border-t border-border pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          Education
        </p>
        <div className="mt-3 space-y-3">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.degree}
              className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
            >
              <div>
                <p className="text-sm font-semibold text-text">{edu.degree}</p>
                <p className="text-xs text-muted">{edu.institution}</p>
              </div>
              <span className="font-mono text-xs text-muted">{edu.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
