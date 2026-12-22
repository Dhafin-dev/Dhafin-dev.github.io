import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-canvas bg-daylight-grid py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-ink/15 bg-butter text-ink shadow-[0_14px_30px_rgba(20,20,19,0.1)]">
          <Compass className="h-10 w-10" strokeWidth={1.8} />
        </div>

        <div className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
          Error 404 · Route Not Found
        </div>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-6xl">
          Looks like we&apos;re{" "}
          <span className="font-serif font-normal italic text-cobalt">off the map.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          The page you&apos;re looking for might have moved, been renamed, or never existed. Let&apos;s head back to safer coordinates.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:bg-cobalt"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
          >
            <span>Browse Selected Work</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
