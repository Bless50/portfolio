"use client";

// ============ NAVBAR — MINIMAL STICKY HEADER ============
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Projects", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-[var(--nav-h)] w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "border-b border-border bg-[var(--nav-bg)] backdrop-blur-md"
          : "border-b border-transparent bg-bg/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-5 md:px-8 lg:px-10">
        {/* ============ BRAND AVATAR + NAME ============ */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-[1.0625rem] font-semibold tracking-tight text-text transition-opacity hover:opacity-80"
        >
          <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-border-strong bg-card-2">
            <Image
              src="/profile-studio.jpg"
              alt={PERSONAL_INFO.name}
              fill
              className="object-cover object-top"
              sizes="36px"
              priority
            />
          </span>
          <span className="truncate">{PERSONAL_INFO.name}</span>
        </Link>

        {/* ============ DESKTOP NAV LINKS ============ */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-section-link text-sm font-medium text-muted transition-colors hover:text-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ============ RIGHT CONTROLS: THEME + PRIMARY CTA ============ */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="tactile-btn hidden items-center justify-center gap-1.5 rounded-full border border-accent bg-accent px-[1.125rem] py-2.5 text-sm font-semibold leading-none text-accent-text hover:border-accent-hover hover:bg-accent-hover lg:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="tactile-btn inline-flex size-10 items-center justify-center rounded-full border border-border bg-card-2 text-text hover:border-accent hover:text-accent lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* ============ MOBILE MENU ============ */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-card px-5 py-5 shadow-sm lg:hidden">
          <nav
            className="flex flex-col gap-3.5"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-medium text-muted transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="tactile-btn mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-text hover:bg-accent-hover"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
