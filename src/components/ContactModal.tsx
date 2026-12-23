"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  X,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolioUI } from "./MotionProvider";

export function ContactModal() {
  const { contactOpen, closeContact } = usePortfolioUI();
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const clearCopyTimer = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!contactOpen) {
      clearCopyTimer();
      setCopied(false);
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeContact();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearCopyTimer();
      previousFocus?.focus();
    };
  }, [contactOpen, closeContact]);

  if (!contactOpen) return null;

  const markCopied = () => {
    clearCopyTimer();
    setCopied(true);
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2400);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      markCopied();
    } catch {
      try {
        const input = document.createElement("input");
        input.value = PROFILE.email;
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        if (ok) markCopied();
      } catch {
        // Ignore clipboard unavailability
      }
    }
  };

  const waDigits = PROFILE.phone.replace(/\D/g, "").replace(/^0/, "62");
  const socialLinks = [
    {
      label: "GitHub",
      handle: PROFILE.githubHandle,
      href: PROFILE.github,
      icon: Github,
      bg: "bg-subtle hover:bg-ink hover:text-canvas",
    },
    {
      label: "LinkedIn",
      handle: PROFILE.linkedinHandle,
      href: PROFILE.linkedin,
      icon: Linkedin,
      bg: "bg-cobalt-soft text-cobalt hover:bg-cobalt hover:text-white",
    },
    {
      label: "Instagram",
      handle: PROFILE.instagramHandle,
      href: PROFILE.instagram,
      icon: Instagram,
      bg: "bg-vermilion-soft text-[#C2410C] hover:bg-vermilion hover:text-white",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      {/* Backdrop */}
      <div
        onClick={closeContact}
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        className="animate-fade-rise relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-ink/15 bg-canvas p-6 shadow-[0_24px_60px_rgba(20,20,19,0.22)] sm:p-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
              <span className="h-2 w-2 rounded-full bg-live" />
              <span>{PROFILE.availability}</span>
            </div>
            <h2
              id="contact-modal-title"
              className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink"
            >
              Let&apos;s build something{" "}
              <span className="font-serif font-normal italic text-cobalt">useful.</span>
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeContact}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors hover:bg-subtle"
            aria-label="Close contact dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {PROFILE.availabilityNote}. Reach out directly via email or connect on any platform below.
        </p>

        {/* Primary Email Copy Card */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-hairline bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-butter text-ink">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
                Direct Email
              </div>
              <div className="text-sm font-semibold text-ink sm:text-[15px]">{PROFILE.email}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              copied ? "bg-live text-white" : "bg-ink text-canvas hover:bg-cobalt"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        {/* Social Cards */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`group flex items-center justify-between rounded-2xl border border-ink/10 p-3.5 transition-all sm:flex-col sm:items-start sm:gap-3 ${item.bg}`}
              >
                <div className="flex items-center gap-2.5 sm:w-full sm:justify-between">
                  <Icon className="h-4 w-4" />
                  <ArrowUpRight className="hidden h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
                </div>
                <div className="text-right sm:text-left">
                  <div className="text-xs font-bold">{item.label}</div>
                  <div className="font-mono text-[11px] opacity-80">{item.handle}</div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Footer Meta */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-vermilion" />
            {PROFILE.location}
          </span>
          <a
            href={`https://wa.me/${waDigits}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink underline-offset-4 hover:text-cobalt hover:underline"
          >
            <Phone className="h-3 w-3" />
            {PROFILE.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
