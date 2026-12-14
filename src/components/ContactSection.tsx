"use client";

// ============ CONTACT SECTION — SPLIT INFO + INQUIRY FORM ============
import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";

interface InquiryFormState {
  name: string;
  email: string;
  details: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<InquiryFormState>({
    name: "",
    email: "",
    details: "",
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedDetails = formState.details.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDetails) {
      setErrorMsg("Please complete your name, email, and project summary.");
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    );
    const bodyLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      "",
      "Project / Role Details:",
      trimmedDetails,
    ].join("\n");

    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border bg-bg py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* ============ LEFT — DIRECT CONTACT & LINKS ============ */}
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl">
              Let&apos;s talk about the work you need.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
              Looking to hire a developer, automate your GoHighLevel CRM, or build a custom AI integration? Send a short note about your role or project.
            </p>

            {/* Primary action pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-accent bg-accent px-6 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.ghlDirectoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-transparent px-6 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
              >
                <span>GHL Directory</span>
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Njoh_Bless_CV.pdf"
                className="tactile-btn inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-transparent px-6 py-2.5 text-sm font-semibold text-text hover:border-border-strong hover:bg-card-2"
              >
                <span>Download CV (PDF)</span>
              </a>
            </div>

            {/* Direct email + copy + phone */}
            <div className="mt-8 space-y-3 border-t border-border pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-sm font-medium text-text transition-colors hover:text-accent sm:text-[15px]"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted hover:border-border-strong hover:text-text"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="font-mono text-sm text-muted">
                {PERSONAL_INFO.phone} · {PERSONAL_INFO.location}
              </p>
            </div>
          </ScrollReveal>

          {/* ============ RIGHT — INQUIRY FORM CARD ============ */}
          <ScrollReveal delayMs={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h3 className="text-xl font-semibold text-text">
                Tell me about the role or project
              </h3>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-text"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-border bg-card-2 px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-text"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-border bg-card-2 px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-medium text-text"
                  >
                    What work do you have in mind?
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    required
                    value={formState.details}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        details: e.target.value,
                      }))
                    }
                    placeholder="Share a brief overview of the web app, GoHighLevel setup, or AI workflow..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-border bg-card-2 px-4 py-3 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="mt-4 text-sm font-medium text-accent">
                  {errorMsg}
                </p>
              )}

              {submitted && !errorMsg && (
                <p role="status" className="mt-4 text-sm text-success">
                  Opening your email client with your inquiry pre-filled. You can also reach me directly at{" "}
                  <span className="font-mono">{PERSONAL_INFO.email}</span>.
                </p>
              )}

              <p className="mt-4 text-xs text-muted">
                Your details are only used to respond to your inquiry.
              </p>

              <button
                type="submit"
                className="tactile-btn mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent bg-accent px-6 py-2.5 text-sm font-semibold text-accent-text hover:border-accent-hover hover:bg-accent-hover"
              >
                <span>Send Inquiry</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
