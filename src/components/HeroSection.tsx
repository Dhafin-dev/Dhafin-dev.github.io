"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowRight, Layers, Sparkles, Trophy, Leaf } from "lucide-react";
import { FIELD_CARDS, PROFILE } from "@/data/portfolio";
import { usePortfolioUI } from "./MotionProvider";

const CARD_ICONS = [Sparkles, Trophy, Leaf];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { isReduced } = usePortfolioUI();

  const handleShuffle = () => {
    setActiveIndex((prev) => (prev + 1) % FIELD_CARDS.length);
  };

  // Order cards so activeIndex is front-most
  const orderedCards = FIELD_CARDS.map((_, i) => FIELD_CARDS[(activeIndex + i) % FIELD_CARDS.length]);

  return (
    <section className="relative overflow-hidden border-b border-hairline bg-canvas bg-daylight-grid">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-ink/12 bg-surface px-3.5 py-1.5 shadow-[0_1px_2px_rgba(20,20,19,0.04)]">
              <span className="h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
                Surabaya, ID · Information Systems @ UNAIR · GPA 3.63
              </span>
            </div>

            <h1 className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.01] tracking-[-0.035em] text-ink sm:text-[3.75rem] lg:text-[4.55rem]">
              Systems builder, interface maker &amp;{" "}
              <span className="font-serif font-normal italic text-cobalt">sustainability</span>{" "}
              <span className="text-vermilion">advocate.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Hi, I&apos;m {PROFILE.name} — Duta FST &amp; Top 5 Duta SDGs UNAIR 2026 and 2× International Gold Medalist building web apps, AI assistants, and hardware systems that solve real community problems.
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-canvas shadow-[0_3px_0_rgba(20,20,19,0.18)] transition-all hover:-translate-y-0.5 hover:bg-cobalt"
              >
                <span>Explore selected work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#lab"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-butter-soft"
              >
                <Layers className="h-4 w-4 text-vermilion" />
                <span>Open SYS.LAB</span>
              </a>
              <Link
                href="/about/"
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-ink underline-offset-4 hover:text-cobalt hover:underline"
              >
                <span>About Dhafin</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Compact Editorial Stat Strip */}
            <div className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-hairline pt-6">
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  5+
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">
                  Featured Builds
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-vermilion sm:text-3xl">
                  2× Gold
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">
                  ISIF &amp; I2ASPO &apos;24
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-cobalt sm:text-3xl">
                  C2 / 84
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">
                  EF SET English
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Field-Card Stack */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[400px] pt-4 pb-10">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Field Notes · 0{activeIndex + 1} / 0{FIELD_CARDS.length}
                </span>
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="cursor-pointer rounded-full border border-ink/15 bg-surface px-3 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:bg-butter"
                >
                  Shuffle card ↻
                </button>
              </div>

              <div
                className="relative h-[340px] w-full cursor-pointer select-none sm:h-[360px]"
                onClick={handleShuffle}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleShuffle();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Shuffle highlight cards"
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {orderedCards
                    .slice()
                    .reverse()
                    .map((card, revIdx) => {
                      const depth = orderedCards.length - 1 - revIdx;
                      const isFront = depth === 0;
                      const cardIdx = FIELD_CARDS.findIndex((c) => c.id === card.id);
                      const Icon = CARD_ICONS[cardIdx] || Sparkles;

                      return (
                        <motion.div
                          key={card.id}
                          layout={!isReduced}
                          initial={
                            isReduced
                              ? { opacity: 1 }
                              : { scale: 0.92, y: 26, rotate: 4, opacity: 0 }
                          }
                          animate={{
                            scale: 1 - depth * 0.05,
                            y: depth * 18,
                            x: depth * 22,
                            rotate: depth === 0 ? -2.5 : depth === 1 ? 3.5 : 8,
                            opacity: 1 - depth * 0.1,
                            zIndex: 10 - depth,
                          }}
                          exit={
                            isReduced
                              ? { opacity: 0 }
                              : { x: 180, rotate: 12, opacity: 0, transition: { duration: 0.24 } }
                          }
                          transition={{ type: "spring", stiffness: 280, damping: 24 }}
                          style={{ backgroundColor: card.bg }}
                          className={`absolute inset-x-0 top-0 flex h-[285px] flex-col justify-between rounded-[2rem] border border-ink/15 p-6 text-ink shadow-[0_18px_36px_rgba(20,20,19,0.12)] sm:h-[300px] sm:p-7 ${
                            isFront ? "ring-1 ring-ink/5" : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink/70">
                              {card.eyebrow}
                            </span>
                            <span
                              style={{ color: card.accent }}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/65"
                            >
                              <Icon className="h-5 w-5" />
                            </span>
                          </div>

                          <div>
                            <div
                              style={{ color: card.accent }}
                              className="inline-block rounded-full bg-white/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                            >
                              {card.badge}
                            </div>
                            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-[1.8rem]">
                              {card.title}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-ink/75">
                              {card.subtitle}
                            </p>
                          </div>

                          <div className="flex items-end justify-between border-t border-ink/15 pt-4">
                            <div>
                              <div className="font-display text-xl font-extrabold leading-none text-ink">
                                {card.stat}
                              </div>
                              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink/65">
                                {card.statLabel}
                              </div>
                            </div>
                            <span className="font-mono text-[11px] text-ink/70">
                              {card.tag}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                </AnimatePresence>
              </div>

              {/* Dots indicator */}
              <div className="mt-1 flex items-center justify-center gap-2">
                {FIELD_CARDS.map((card, i) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Show card ${card.title}`}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      i === activeIndex ? "w-7 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
