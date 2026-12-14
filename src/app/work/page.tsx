// ============ ALL PROJECTS DIRECTORY PAGE ============
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { WorkSection } from "@/components/WorkSection";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "All Projects — Njoh Bless Nde",
  description:
    "Full-stack web platforms, AI agents, and GoHighLevel CRM automation case studies by Njoh Bless Nde.",
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-[1320px] px-5 pt-8 md:px-8 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>

        <WorkSection showAllLink={false} />
      </main>

      <Footer />
    </div>
  );
}
