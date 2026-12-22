"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Navigation,
  Radio,
  ShieldCheck,
  Sparkles,
  QrCode,
  BatteryCharging,
  Gauge,
  ScanLine,
} from "lucide-react";
import { MERI_ROUTES, TANYART_QA } from "@/data/portfolio";
import { usePortfolioUI } from "./MotionProvider";

type LabTab = "qr" | "rag" | "meri";

const LAB_TABS: { id: LabTab; label: string; shortLabel: string }[] = [
  { id: "qr", label: "01 QR Receipt (LaundryLog)", shortLabel: "01 QR Receipt" },
  { id: "rag", label: "02 TanyaRT RAG", shortLabel: "02 TanyaRT RAG" },
  { id: "meri", label: "03 MERI Telemetry", shortLabel: "03 MERI Telemetry" },
];

/** Deterministic crisp SVG pseudo-QR code driven by receipt string so it updates live */
function DynamicQrSvg({ seed }: { seed: string }) {
  const size = 9;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells: { x: number; y: number; accent: boolean }[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Reserve 3 finder corners
      const inTL = x < 3 && y < 3;
      const inTR = x >= size - 3 && y < 3;
      const inBL = x < 3 && y >= size - 3;
      if (inTL || inTR || inBL) continue;

      const bit = Math.abs((hash ^ (x * 31 + y * 97 + seed.length * 13)) % 7);
      if (bit < 4) {
        cells.push({ x, y, accent: bit === 0 && (x + y) % 3 === 0 });
      }
    }
  }

  const drawFinder = (ox: number, oy: number) => (
    <g key={`${ox}-${oy}`}>
      <rect x={ox} y={oy} width="3" height="3" rx="0.4" fill="#141413" />
      <rect x={ox + 0.5} y={oy + 0.5} width="2" height="2" rx="0.25" fill="#FFFFFF" />
      <rect x={ox + 0.9} y={oy + 0.9} width="1.2" height="1.2" rx="0.15" fill="#141413" />
    </g>
  );

  return (
    <svg
      viewBox={`-0.5 -0.5 ${size + 1} ${size + 1}`}
      className="h-28 w-28 sm:h-32 sm:w-32"
      role="img"
      aria-label={`Dynamic QR preview for ${seed}`}
    >
      {drawFinder(0, 0)}
      {drawFinder(size - 3, 0)}
      {drawFinder(0, size - 3)}
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x + 0.08}
          y={c.y + 0.08}
          width="0.84"
          height="0.84"
          rx="0.16"
          fill={c.accent ? "#FF5A26" : "#141413"}
        />
      ))}
    </svg>
  );
}

export function SysLabSection() {
  const { isReduced } = usePortfolioUI();
  const [activeTab, setActiveTab] = useState<LabTab>("qr");

  // Demo 1: LaundryLog QR receipt
  const [customerName, setCustomerName] = useState("Budi Santoso");
  const [weightKg, setWeightKg] = useState("3.5");
  const [serviceTier, setServiceTier] = useState<"Express" | "Regular">("Express");

  // Demo 2: TanyaRT RAG
  const [selectedQaId, setSelectedQaId] = useState(TANYART_QA[0].id);

  // Demo 3: MERI Telemetry
  const [routeId, setRouteId] = useState(MERI_ROUTES[0].id);

  const numericWeight = Math.max(0.5, Number.parseFloat(weightKg) || 1);
  const pricePerKg = serviceTier === "Express" ? 8000 : 6000;
  const totalIdr = Math.round(numericWeight * pricePerKg);
  const formattedTotal = new Intl.NumberFormat("id-ID").format(totalIdr);
  const activeQa = TANYART_QA.find((q) => q.id === selectedQaId) || TANYART_QA[0];
  const activeRoute = MERI_ROUTES.find((r) => r.id === routeId) || MERI_ROUTES[0];
  const qrSeed = `LL-042|${customerName || "Guest"}|${numericWeight}|${serviceTier}`;

  return (
    <section id="lab" className="scroll-mt-16 bg-ink py-16 text-canvas sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header + Switcher Pills */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-butter">
              02 / SYS.LAB · Live Playground
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Don&apos;t just read —{" "}
              <span className="font-serif font-normal italic text-pistachio">try my systems.</span>
            </h2>
          </div>

          {/* Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interactive lab demos">
            {LAB_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all ${
                    active
                      ? "bg-butter text-ink shadow-[0_2px_0_rgba(255,255,255,0.2)]"
                      : "bg-ink-soft text-canvas/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contrast White Interactive Stage */}
        <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-surface p-6 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            {activeTab === "qr" && (
              <motion.div
                key="qr"
                initial={isReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-cobalt">
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Live Demo · LaundryLog QR Generator</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                    Type a customer name &amp; weight to preview a real thermal basket QR ticket.
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                        Customer Name
                      </span>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Budi Santoso"
                        maxLength={28}
                        className="mt-1.5 w-full rounded-xl border border-cobalt/40 bg-canvas px-4 py-2.5 text-sm font-medium text-ink focus:border-cobalt focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                        Order Weight (kg)
                      </span>
                      <input
                        type="number"
                        min="0.5"
                        max="30"
                        step="0.5"
                        value={weightKg}
                        onChange={(e) => setWeightKg(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 font-mono text-sm font-semibold text-ink focus:border-cobalt focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                      Tier:
                    </span>
                    {(["Express", "Regular"] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setServiceTier(tier)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          serviceTier === tier
                            ? "bg-cobalt text-white"
                            : "bg-subtle text-muted hover:text-ink"
                        }`}
                      >
                        {tier} ({tier === "Express" ? "Rp 8k/kg" : "Rp 6k/kg"})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Thermal Receipt Ticket */}
                <div className="lg:col-span-5">
                  <div className="mx-auto max-w-xs rounded-2xl border border-ink/15 bg-canvas p-5 text-center shadow-[0_10px_28px_rgba(20,20,19,0.08)]">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                      LAUNDRYLOG · #LL-042
                    </div>
                    <div className="my-3 border-t border-dashed border-ink/20" />
                    <div className="flex justify-center">
                      <DynamicQrSvg seed={qrSeed} />
                    </div>
                    <div className="mt-3 font-mono text-xs font-bold uppercase text-ink">
                      {customerName.trim() || "Walk-in Guest"} · {numericWeight.toFixed(1)} kg
                    </div>
                    <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-forest">
                      STATUS: WASHING · ZERO LOGIN
                    </div>
                    <div className="my-3 border-t border-dashed border-ink/20" />
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-muted">{serviceTier}</span>
                      <span className="font-bold text-cobalt">Rp {formattedTotal}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "rag" && (
              <motion.div
                key="rag"
                initial={isReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-plum">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Live Demo · TanyaRT RAG Assistant</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink">
                    Pick a resident question to inspect source-grounded retrieval.
                  </h3>
                  <div className="mt-5 space-y-2.5">
                    {TANYART_QA.map((item) => {
                      const active = item.id === activeQa.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedQaId(item.id)}
                          className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left text-sm font-medium transition-all ${
                            active
                              ? "border-plum bg-lavender/70 text-ink shadow-sm"
                              : "border-hairline bg-canvas text-muted hover:border-plum/40 hover:text-ink"
                          }`}
                        >
                          {item.question}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-plum/20 bg-lavender/25 p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-plum">
                          <CheckCircle2 className="h-3 w-3" /> Grounded Response
                        </span>
                        <span className="font-mono text-xs font-bold text-plum">
                          Confidence: {activeQa.confidence}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                        {activeQa.answer}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-3 border-t border-plum/15 pt-4 sm:grid-cols-2">
                      <div className="rounded-xl bg-white p-3">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Cited Source
                        </div>
                        <div className="mt-1 font-mono text-xs font-semibold text-ink">
                          {activeQa.source}
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-3">
                        <div className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-forest">
                          <ShieldCheck className="h-3 w-3" /> Security Guard
                        </div>
                        <div className="mt-1 text-xs font-medium text-ink">
                          {activeQa.security}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "meri" && (
              <motion.div
                key="meri"
                initial={isReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-vermilion">
                    <Radio className="h-3.5 w-3.5" />
                    <span>Live Demo · MERI Robot Telemetry</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink">
                    Switch autonomous ward routes to inspect simulated telemetry.
                  </h3>
                  <div className="mt-5 space-y-2.5">
                    {MERI_ROUTES.map((route) => {
                      const active = route.id === activeRoute.id;
                      return (
                        <button
                          key={route.id}
                          type="button"
                          onClick={() => setRouteId(route.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                            active
                              ? "border-vermilion bg-vermilion-soft text-ink"
                              : "border-hairline bg-canvas text-muted hover:border-vermilion/40 hover:text-ink"
                          }`}
                        >
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            <Navigation className="h-4 w-4 text-vermilion" />
                            {route.label}
                          </span>
                          <span className="font-mono text-xs">{route.distance}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-2xl border border-vermilion/20 bg-canvas p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                        UNIT: MERI-ISIF-24 · {activeRoute.status}
                      </span>
                      <span className="rounded-full bg-butter px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink">
                        ETA {activeRoute.eta}
                      </span>
                    </div>

                    {/* Metrics Row */}
                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div className="rounded-2xl border border-hairline bg-surface p-4">
                        <BatteryCharging className="h-4 w-4 text-forest" />
                        <div className="mt-2 font-display text-2xl font-extrabold text-ink">
                          {activeRoute.battery}%
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Battery
                        </div>
                      </div>
                      <div className="rounded-2xl border border-hairline bg-surface p-4">
                        <Gauge className="h-4 w-4 text-cobalt" />
                        <div className="mt-2 font-display text-2xl font-extrabold text-ink">
                          {activeRoute.velocity}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Velocity
                        </div>
                      </div>
                      <div className="rounded-2xl border border-hairline bg-surface p-4">
                        <ScanLine className="h-4 w-4 text-vermilion" />
                        <div className="mt-2 font-display text-2xl font-extrabold text-ink">
                          {activeRoute.clearance}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Clearance
                        </div>
                      </div>
                    </div>

                    {/* Route Waypoints */}
                    <div className="mt-6">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Autonomous Waypoint Path (Simulated Concept)
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {activeRoute.waypoints.map((wp, idx) => (
                          <React.Fragment key={wp}>
                            <span
                              className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold ${
                                idx === 0
                                  ? "bg-ink text-canvas"
                                  : idx === activeRoute.waypoints.length - 1
                                  ? "bg-vermilion text-white"
                                  : "border border-hairline bg-surface text-ink"
                              }`}
                            >
                              {wp}
                            </span>
                            {idx < activeRoute.waypoints.length - 1 && (
                              <span className="font-mono text-xs text-muted">→</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
