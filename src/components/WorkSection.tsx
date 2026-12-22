"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { ProjectMiniPreview } from "./ProjectMiniPreview";
import { usePortfolioUI } from "./MotionProvider";

const CATEGORIES: ProjectCategory[] = ["All", "Full-Stack", "AI & Web", "Robotics & IoT"];

function isValidCategory(value: string | null): value is ProjectCategory {
  return value === "All" || value === "Full-Stack" || value === "AI & Web" || value === "Robotics & IoT";
}

function WorkSectionInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openContact, isReduced } = usePortfolioUI();

  const urlCat = searchParams.get("category");
  const [category, setCategory] = useState<ProjectCategory>(() =>
    isValidCategory(urlCat) ? urlCat : "All"
  );
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  // Always stay synced with URL query params on mount / back-forward navigation
  useEffect(() => {
    if (isValidCategory(urlCat)) {
      setCategory(urlCat);
    } else if (urlCat === null) {
      setCategory("All");
    }
  }, [urlCat]);

  const handleSelectCategory = (cat: ProjectCategory) => {
    setCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `/?${qs}#work` : "/#work", { scroll: false });
  };

  const filtered =
    category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section id="work" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-vermilion">
              01 / Selected Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Built to ship,{" "}
              <span className="font-serif font-normal italic text-cobalt">tested</span> in the field.
            </h2>
          </div>

          {/* Grid / Index View Toggle */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-hairline bg-surface p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "grid" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
              }`}
              aria-pressed={viewMode === "grid"}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "index" ? "bg-ink text-canvas" : "text-muted hover:text-ink"
              }`}
              aria-pressed={viewMode === "index"}
            >
              <List className="h-3.5 w-3.5" />
              <span>Index</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2 border-b border-hairline pb-3"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const count =
              cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectCategory(cat)}
                className={`relative cursor-pointer px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span>{cat}</span>
                <span className="ml-1.5 font-mono text-[11px] opacity-65">{count}</span>
                {active && (
                  <motion.span
                    layoutId={isReduced ? undefined : "work-filter-underline"}
                    className="absolute inset-x-2 -bottom-[13px] h-[3px] rounded-full bg-cobalt"
                  />
                )}
              </button>
            );
          })}
        </div>

      {/* Content: Bento Grid or Editorial Index */}
        {viewMode === "grid" ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => {
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}/`}
                  className="group flex flex-col justify-between rounded-[2rem] border border-hairline bg-surface p-4 transition-all duration-200 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_18px_36px_rgba(20,20,19,0.08)]"
                >
                  {/* Tinted Inner Preview Panel */}
                  <div>
                    <div
                      style={{ backgroundColor: project.accentBg }}
                      className="rounded-[1.4rem] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          style={{ color: project.accentText }}
                          className="font-mono text-[10px] font-bold uppercase tracking-wider"
                        >
                          {project.index} · {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
                          {project.links.live ? "Live App" : project.award ? "Award" : "Case Study"}
                          <ArrowUpRight className="h-2.5 w-2.5" />
                        </span>
                      </div>
                      <ProjectMiniPreview type={project.previewType} />
                    </div>

                    <div className="px-2 pt-5">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-cobalt">
                        {project.title}
                      </h3>
                      <div
                        style={{ color: project.accentText }}
                        className="mt-0.5 text-xs font-semibold"
                      >
                        {project.context}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-hairline/70 px-2 pt-3">
                    <span className="truncate font-mono text-[11px] text-muted">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-ink/70">
                      {project.year}
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* 6th Dashed Slot: Pitch an idea */}
            <button
              type="button"
              onClick={openContact}
              className="group flex min-h-[340px] cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-ink/20 bg-subtle/60 p-8 text-center transition-all hover:-translate-y-1 hover:border-vermilion hover:bg-vermilion-soft/40"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted">
                06 / Next Build
              </span>
              <h3 className="mt-3 font-serif text-4xl font-normal italic leading-tight text-ink">
                Your project could sit here.
              </h3>
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white shadow-[0_3px_0_rgba(20,20,19,0.16)] transition-transform group-hover:-translate-y-0.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Pitch an idea</span>
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        ) : (
          /* Editorial Index View */
          <div className="mt-6 overflow-hidden rounded-3xl border border-hairline bg-surface">
            <div className="hidden grid-cols-12 gap-4 border-b border-hairline bg-subtle/70 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted md:grid">
              <div className="col-span-1">No.</div>
              <div className="col-span-4">Project</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-3">Primary Stack</div>
              <div className="col-span-2 text-right">Year</div>
            </div>
            <div className="divide-y divide-hairline">
              {filtered.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}/`}
                  className="group grid grid-cols-1 items-center gap-2 px-5 py-4 transition-colors hover:bg-subtle/60 md:grid-cols-12 md:gap-4 md:px-6 md:py-5"
                >
                  <div className="font-mono text-xs font-semibold text-muted md:col-span-1">
                    {project.index}
                  </div>
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2 font-display text-lg font-extrabold text-ink group-hover:text-cobalt">
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </div>
                    <div className="text-xs text-muted">{project.context}</div>
                  </div>
                  <div className="md:col-span-2">
                    <span
                      style={{ backgroundColor: project.accentBg, color: project.accentText }}
                      className="inline-block rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                    >
                      {project.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 md:col-span-3">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="font-mono text-xs font-medium text-muted md:col-span-2 md:text-right">
                    {project.year}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <Suspense
      fallback={
        <section id="work" className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="h-12 w-64 animate-pulse rounded-xl bg-subtle" />
          </div>
        </section>
      }
    >
      <WorkSectionInner />
    </Suspense>
  );
}
