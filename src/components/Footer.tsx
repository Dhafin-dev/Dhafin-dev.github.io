"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolioUI, type MotionPreference } from "./MotionProvider";

export function Footer() {
  const { openContact, motionPref, setMotionPref } = usePortfolioUI();

  return (
    <footer className="mt-20 border-t border-hairline bg-canvas">
      {/* Sunburst Butter CTA Band */}
      <div className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink/15 bg-butter p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/30" />
          <div className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-vermilion/20" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-canvas/90 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
                <span className="h-2 w-2 rounded-full bg-live" />
                <span>Available for 2026 Internships &amp; Collabs</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Have a crisp brief or{" "}
                <span className="font-serif font-normal italic">an ambitious idea?</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/80 sm:text-base">
                Let&apos;s ship something thoughtful — from full-stack systems and AI tools to student-led tech initiatives.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openContact}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:bg-cobalt"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-canvas/90 px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Meta Row */}
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-t border-hairline pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 font-display text-base font-extrabold text-ink">
              <span>{PROFILE.name}</span>
              <span className="inline-block h-2 w-2 rounded-full bg-vermilion" />
            </div>
            <p className="mt-1 text-xs text-muted">
              Surabaya, ID · Built with Next.js static export &amp; hosted on GitHub Pages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted lg:flex-nowrap lg:gap-5">
            <Link href="/#work" className="hover:text-ink">
              Work
            </Link>
            <Link href="/#lab" className="hover:text-ink">
              Lab
            </Link>
            <Link href="/about/" className="hover:text-ink">
              About
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>

          {/* Motion preference selector */}
          <label className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 text-xs text-muted">
            <span className="font-mono text-[11px] uppercase tracking-wider">Motion</span>
            <select
              value={motionPref}
              onChange={(e) => setMotionPref(e.target.value as MotionPreference)}
              className="cursor-pointer bg-transparent font-medium text-ink focus:outline-none"
              aria-label="Motion preference"
            >
              <option value="system">System</option>
              <option value="full">Full</option>
              <option value="reduced">Reduced</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
          <span>© 2026 {PROFILE.name}</span>
          <span>Daylight Editorial Bento · {PROFILE.instagramHandle}</span>
        </div>
      </div>
    </footer>
  );
}
