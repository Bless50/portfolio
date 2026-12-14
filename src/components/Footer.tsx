// ============ FOOTER — MINIMAL ============
import React from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg py-10">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8 lg:px-10">
        <div>
          <p className="text-base font-semibold text-text">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-0.5 text-sm text-muted">
            {PERSONAL_INFO.title} · © {currentYear}
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted"
          aria-label="Footer links"
        >
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="transition-colors hover:text-text"
          >
            Email
          </a>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            WhatsApp
          </a>
          <a
            href={PERSONAL_INFO.ghlDirectoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            GHL Directory
          </a>
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Njoh_Bless_CV.pdf"
            className="transition-colors hover:text-text"
          >
            Download CV
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            GitHub
          </a>
          <Link href="/work" className="transition-colors hover:text-text">
            All Projects
          </Link>
        </nav>
      </div>
    </footer>
  );
}
