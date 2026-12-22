"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award, Code2 } from "lucide-react";
import { LEADERSHIP_ITEMS, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

type LedgerMode = "stack" | "leadership";

// Flatten primary interactive chips matching Figma aesthetics
const FEATURED_CHIPS = [
  "Next.js",
  "TypeScript",
  "Supabase",
  "Python",
  "FastAPI",
  "Flutter",
  "Gemini AI",
  "Arduino",
  "Docker",
  "Figma",
];

function matchProjectsForSkill(skill: string) {
  const key = skill.toLowerCase();
  return PROJECTS.filter((p) =>
    p.stack.some((s) => s.toLowerCase().includes(key) || key.includes(s.toLowerCase()))
  );
}

export function TwoWorldsLedger() {
  const [mode, setMode] = useState<LedgerMode>("stack");
  const [selectedSkill, setSelectedSkill] = useState<string>("Supabase");

  const matchedProjects = matchProjectsForSkill(selectedSkill);

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header + Two-Worlds Toggle */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-cobalt">
              03 / Stack Map ↔ Leadership Ledger
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Two worlds,{" "}
              <span className="font-serif font-normal italic text-vermilion">one craft.</span>
            </h2>
          </div>

          <div className="inline-flex w-fit items-center rounded-full border border-hairline bg-surface p-1 shadow-[0_1px_2px_rgba(20,20,19,0.04)]">
            <button
              type="button"
              onClick={() => setMode("stack")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                mode === "stack" ? "bg-cobalt text-white" : "text-muted hover:text-ink"
              }`}
              aria-pressed={mode === "stack"}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Engineering Stack</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("leadership")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                mode === "leadership" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
              }`}
              aria-pressed={mode === "leadership"}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Leadership &amp; SDGs</span>
            </button>
          </div>
        </div>

        {mode === "stack" ? (
          <div className="mt-8">
            {/* Clickable Highlight Chips */}
            <div className="flex flex-wrap gap-2.5">
              {FEATURED_CHIPS.map((chip) => {
                const active = selectedSkill === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setSelectedSkill(chip)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                      active
                        ? "border-cobalt bg-cobalt text-white shadow-[0_3px_0_rgba(29,78,216,0.22)]"
                        : "border-hairline bg-surface text-ink hover:-translate-y-0.5 hover:border-ink/30"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            {/* Highlight Callout Bar (matching Figma yellow strip) */}
            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-butter-soft p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="font-mono text-xs text-ink">
                <span className="font-bold">{selectedSkill} selected</span>
                {" → "}
                {matchedProjects.length > 0 ? (
                  <span>
                    powers{" "}
                    <strong>
                      {matchedProjects.length} shipped{" "}
                      {matchedProjects.length === 1 ? "project" : "projects"}
                    </strong>
                    : {matchedProjects.map((p) => p.title).join(", ")}
                  </span>
                ) : (
                  <span>used across UI/UX prototyping, design systems, and research decks.</span>
                )}
              </div>

              {matchedProjects.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {matchedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}/`}
                      className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas"
                    >
                      <span>{project.shortTitle}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Full Categorized Stack Grid */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-hairline bg-surface p-5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: group.accent }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    <h3 className="font-display text-sm font-extrabold text-ink">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const isMatch =
                        skill.toLowerCase() === selectedSkill.toLowerCase();
                      return (
                        <span
                          key={skill}
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                            isMatch
                              ? "bg-cobalt text-white font-bold"
                              : "bg-subtle text-ink/80"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Leadership & SDGs Ledger */
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_ITEMS.map((item) => (
              <article
                key={`${item.role}-${item.org}`}
                className="flex flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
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
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
