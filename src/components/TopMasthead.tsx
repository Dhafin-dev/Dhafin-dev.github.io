"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolioUI } from "./MotionProvider";

export function TopMasthead() {
  const pathname = usePathname();
  const { openContact } = usePortfolioUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const isWork = pathname?.startsWith("/work");
  const isAbout = pathname?.startsWith("/about");

  const navLinks = [
    { label: "Work", href: "/#work", active: isWork },
    { label: "Lab", href: "/#lab", active: false },
    { label: "About", href: "/about/", active: isAbout },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline/90 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-ink"
          aria-label="Ahmad Dhafin Home"
        >
          <span className="inline-flex h-8 items-center gap-1 rounded-full border border-ink/15 bg-surface px-2.5 shadow-[0_1px_0_rgba(20,20,19,0.06)] transition-transform duration-200 group-hover:-translate-y-0.5">
            <span>{PROFILE.monogram}</span>
            <span className="inline-block h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-ink sm:inline">
            {PROFILE.shortName}
            <span className="text-muted">.dev</span>
          </span>
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-hairline bg-surface/90 p-1 shadow-[0_1px_2px_rgba(20,20,19,0.04)] md:flex" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                item.active
                  ? "bg-ink text-canvas"
                  : "text-muted hover:bg-subtle hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Availability + CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink lg:flex">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider">{PROFILE.availability}</span>
          </div>

          <button
            type="button"
            onClick={openContact}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-2 text-xs font-semibold text-white shadow-[0_2px_0_rgba(20,20,19,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#1E40AF] active:translate-y-0 sm:px-4 sm:text-sm"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface text-ink md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-hairline bg-canvas px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {isHome ? (
              <>
                <a
                  href="#work"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-subtle"
                >
                  Work
                </a>
                <a
                  href="#lab"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-subtle"
                >
                  Lab
                </a>
              </>
            ) : (
              <>
                <Link
                  href="/#work"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-subtle"
                >
                  Work
                </Link>
                <Link
                  href="/#lab"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-subtle"
                >
                  Lab
                </Link>
              </>
            )}
            <Link
              href="/about/"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl px-3 py-2 text-sm font-medium ${
                isAbout ? "bg-ink text-canvas" : "text-ink hover:bg-subtle"
              }`}
            >
              About
            </Link>
            <div className="mt-2 flex items-center gap-2 border-t border-hairline pt-2.5 px-3 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-live" />
              <span className="font-mono uppercase tracking-wider">{PROFILE.availability}</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
