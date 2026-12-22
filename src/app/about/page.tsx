import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Award, GraduationCap, MapPin, Trophy } from "lucide-react";
import { COMMUNITY_NOTE, CREDENTIALS, LEADERSHIP_ITEMS, PROFILE } from "@/data/portfolio";
import { JsonLd } from "@/components/JsonLd";

const ABOUT_DESCRIPTION =
  "About Ahmad Dhafin Al Farisy: UNAIR Information Systems (GPA 3.63), Duta FST & Top 5 Duta SDGs 2026, EF SET C2 (84/100), UKBI 703 & ELPT 557.";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: "/about/" },
  openGraph: {
    title: `About — ${PROFILE.name}`,
    description: ABOUT_DESCRIPTION,
    url: "https://dhafin-dev.github.io/about/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `About ${PROFILE.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `About — ${PROFILE.name}`,
    description: ABOUT_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://dhafin-dev.github.io/about/#aboutpage",
  url: "https://dhafin-dev.github.io/about/",
  name: `About — ${PROFILE.name}`,
  description: ABOUT_DESCRIPTION,
  isPartOf: { "@id": "https://dhafin-dev.github.io/#website" },
  about: { "@id": "https://dhafin-dev.github.io/#person" },
};

export default function AboutPage() {
  return (
    <div className="bg-canvas pb-10">
      <JsonLd data={aboutJsonLd} />
      {/* Intro Hero */}
      <section className="border-b border-hairline bg-daylight-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
                About · Biography &amp; Credentials
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl">
                I&apos;m {PROFILE.name},{" "}
                <span className="font-serif font-normal italic text-vermilion">
                  builder &amp; ambassador.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {PROFILE.bioExtended}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ink">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5">
                  <MapPin className="h-4 w-4 text-vermilion" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5">
                  <GraduationCap className="h-4 w-4 text-cobalt" />
                  {PROFILE.degree}
                </span>
              </div>
            </div>

            {/* Yellow Credentials Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-ink/15 bg-butter p-7 shadow-[0_18px_40px_rgba(20,20,19,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                    Academic Snapshot
                  </span>
                  <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] font-bold uppercase text-canvas">
                    2024 – 2026
                  </span>
                </div>

                <div className="mt-5">
                  <div className="font-display text-2xl font-extrabold text-ink">
                    {PROFILE.university}
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink/75">
                    B.Sc. Information Systems · {PROFILE.semester}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-ink/15 pt-5">
                  <div>
                    <div className="font-display text-3xl font-extrabold text-ink">3.63</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink/70">
                      GPA / 4.00
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-ink">2×</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink/70">
                      Intl Gold 2024
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 font-mono text-[11px] font-semibold text-canvas hover:bg-cobalt"
                  >
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ink hover:bg-white"
                  >
                    LinkedIn <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ink hover:bg-white"
                  >
                    {PROFILE.instagramHandle} <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scores & Credentials Band */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-vermilion">
          Verified Proficiency &amp; Honors
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Scores &amp; language benchmarks
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.label}
              style={{ backgroundColor: cred.bg }}
              className="rounded-3xl border border-ink/10 p-6"
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70">
                {cred.label}
              </div>
              <div className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">
                {cred.value}
              </div>
              <div className="mt-1.5 text-xs font-medium text-ink/75">{cred.detail}</div>
            </div>
          ))}
        </div>

        {/* Awards Callout */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-3xl border border-hairline bg-surface p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-vermilion-soft text-vermilion">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-vermilion">
                International Award · 2024
              </div>
              <h3 className="mt-1 font-display text-lg font-extrabold text-ink">
                Gold Medal — ISIF 2024 (Bali)
              </h3>
              <p className="mt-1 text-sm text-muted">
                Awarded by IYSA for MERI: Autonomous Medical Carrier Robot designed to reduce infection risk in clinical wards.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-3xl border border-hairline bg-surface p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-butter text-ink">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/70">
                International Award · 2024
              </div>
              <h3 className="mt-1 font-display text-lg font-extrabold text-ink">
                Gold Medal — I2ASPO 2024 (Surabaya)
              </h3>
              <p className="mt-1 text-sm text-muted">
                Awarded by IYSA for ATP Biawak Portable Unmanned Ground Vehicle integrating vision and IoT systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Cards */}
      <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt">
          Leadership &amp; Service
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          6 active &amp; recent roles
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP_ITEMS.map((item) => (
            <article
              key={`${item.role}-${item.org}`}
              className="rounded-3xl border border-hairline bg-surface p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ backgroundColor: item.accentBg, color: item.accentText }}
                  className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                >
                  {item.badge}
                </span>
                <span className="font-mono text-[11px] text-muted">{item.period}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-ink">
                {item.role}
              </h3>
              <div className="mt-1 text-xs font-semibold text-cobalt">{item.org}</div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-hairline bg-subtle px-5 py-4 text-sm text-muted">
          Also volunteered with <strong className="text-ink">{COMMUNITY_NOTE.org}</strong> ({COMMUNITY_NOTE.period}).
        </div>
      </section>
    </div>
  );
}
