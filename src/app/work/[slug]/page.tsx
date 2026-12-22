import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Github, Trophy } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectMiniPreview } from "@/components/ProjectMiniPreview";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      type: "article",
      title: `${project.title} — Case Study · Ahmad Dhafin Al Farisy`,
      description: project.summary,
      url: `https://dhafin-dev.github.io/work/${project.slug}/`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${project.title} case study by Ahmad Dhafin Al Farisy`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study · Ahmad Dhafin Al Farisy`,
      description: project.summary,
      images: ["/og-image.png"],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://dhafin-dev.github.io/" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://dhafin-dev.github.io/#work" },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://dhafin-dev.github.io/work/${project.slug}/`,
      },
    ],
  };

  return (
    <article className="bg-canvas pb-12">
      <JsonLd data={breadcrumbJsonLd} />
      {/* Top Hero Band */}
      <section
        style={{ backgroundColor: project.accentBg }}
        className="border-b border-ink/10 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </Link>

          <div className="mt-7 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ backgroundColor: project.accentBadgeBg }}
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white"
                >
                  Case Study {project.index} · {project.category}
                </span>
                {project.award && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3 py-1 font-mono text-[11px] font-bold text-ink">
                    <Trophy className="h-3 w-3 text-vermilion" />
                    {project.award}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl font-serif text-2xl italic leading-snug text-ink/85 sm:text-3xl">
                {project.headline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75">
                {project.description}
              </p>

              {/* External Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:bg-cobalt"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Visit Live App</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/90 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-ink/10 bg-white/60 p-5 shadow-[0_18px_40px_rgba(20,20,19,0.08)] backdrop-blur-sm">
                <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink/60">
                  Interactive System Preview
                </div>
                <ProjectMiniPreview type={project.previewType} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Specs Rail */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky Specs Rail */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-hairline bg-surface p-6">
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                  Project Specs
                </div>
                <dl className="mt-4 space-y-4 divide-y divide-hairline">
                  <div className="pt-1">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Role
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{project.role}</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Context
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{project.context}</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Year
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-bold text-ink">{project.year}</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Category
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{project.category}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-3xl border border-hairline bg-surface p-6">
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                  Key Metrics
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl bg-subtle p-3">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {m.label}
                      </div>
                      <div className="mt-1 font-display text-sm font-extrabold text-ink">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-hairline bg-surface p-6">
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                  Stack
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-hairline bg-canvas px-3 py-1 font-mono text-[11px] font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Narrative Column */}
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-3xl border border-hairline bg-surface p-7 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
                01 / The Problem
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-ink">
                Why this needed to be built
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{project.problem}</p>
            </div>

            <div className="rounded-3xl border border-hairline bg-surface p-7 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
                02 / The Solution
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-ink">
                Approach &amp; product design
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{project.solution}</p>
            </div>

            <div className="rounded-3xl border border-hairline bg-surface p-7 sm:p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-forest">
                03 / System Architecture
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-ink">
                How it fits together
              </h2>
              <ul className="mt-4 space-y-3">
                {project.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-subtle/70 p-4 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-hairline bg-butter-soft p-7">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                  Highlights
                </span>
                <ul className="mt-3 space-y-2.5 text-sm text-ink/85">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-hairline bg-ink p-7 text-canvas">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-butter">
                  Outcome
                </span>
                <p className="mt-3 text-sm leading-relaxed text-canvas/90">{project.outcome}</p>
              </div>
            </div>

            {/* Next Case Study Card */}
            <Link
              href={`/work/${nextProject.slug}/`}
              style={{ backgroundColor: nextProject.accentBg }}
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-ink/10 p-7 transition-all hover:-translate-y-0.5 sm:flex-row sm:items-center"
            >
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/65">
                  Next Case Study · {nextProject.index}
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {nextProject.title}
                </h3>
                <p className="mt-1 text-sm text-ink/75">{nextProject.context}</p>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-canvas transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
