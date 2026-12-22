import React from "react";
import { CheckCircle2, QrCode, Radio, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectMiniPreview({ type }: { type: ProjectItem["previewType"] }) {
  if (type === "laundrylog") {
    return (
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-cobalt/15 bg-white p-4 shadow-[0_6px_20px_rgba(29,78,216,0.08)] sm:grid-cols-5">
        <div className="sm:col-span-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
              <span>#LL-2048</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-pistachio-soft px-2 py-0.5 text-[10px] font-semibold text-forest">
                <CheckCircle2 className="h-2.5 w-2.5" /> Ready
              </span>
            </div>
            <div className="mt-2 font-display text-base font-extrabold text-ink">
              Express Wash &amp; Fold
            </div>
            <div className="mt-1 text-xs text-muted">4.5 kg · Outlet Ketintang</div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-dashed border-hairline pt-2 font-mono text-xs">
            <span className="text-muted">Total</span>
            <span className="font-bold text-cobalt">Rp 36.000</span>
          </div>
        </div>
        <div className="sm:col-span-2 flex flex-col items-center justify-center rounded-xl bg-cobalt-soft/70 p-3">
          <QrCode className="h-12 w-12 text-cobalt" strokeWidth={1.7} />
          <span className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-cobalt">
            Scan Ticket
          </span>
        </div>
      </div>
    );
  }

  if (type === "rtconnect") {
    return (
      <div className="rounded-2xl border border-forest/15 bg-white p-4 shadow-[0_6px_20px_rgba(22,101,52,0.08)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-forest">
            <Sparkles className="h-3 w-3" /> TanyaRT RAG
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-pistachio-soft px-2 py-0.5 font-mono text-[9px] font-bold text-forest">
            <ShieldCheck className="h-2.5 w-2.5" /> PIN 6-Digit
          </span>
        </div>
        <div className="mt-2.5 rounded-xl bg-subtle p-2.5 text-xs text-ink">
          &ldquo;Need Domisili letter signed?&rdquo;
        </div>
        <div className="mt-2 rounded-xl bg-pistachio-soft/75 p-2.5 text-[11px] leading-relaxed text-ink">
          Verified against <span className="font-mono font-semibold text-forest">SOP-RT04</span>. QR PDF ready after RT PIN approval.
        </div>
      </div>
    );
  }

  if (type === "skillbridge") {
    return (
      <div className="rounded-2xl border border-plum/15 bg-white p-4 shadow-[0_6px_20px_rgba(91,33,182,0.08)]">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-plum">
          <span className="inline-flex items-center gap-1">
            <Terminal className="h-3 w-3" /> FastAPI + Gemini
          </span>
          <span>PG 15</span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-lavender/65 px-3 py-2 text-xs">
            <span className="font-semibold text-ink">Student Brief Match</span>
            <span className="font-mono text-[11px] font-bold text-plum">94%</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-subtle px-3 py-2 text-xs">
            <span className="font-medium text-muted">UMKM Scope Ready</span>
            <span className="h-2 w-2 rounded-full bg-live" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "meri") {
    return (
      <div className="rounded-2xl border border-amber-700/15 bg-white p-4 shadow-[0_6px_20px_rgba(146,64,14,0.08)]">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-amber-800">
          <span className="inline-flex items-center gap-1">
            <Radio className="h-3 w-3" /> Telemetry Live
          </span>
          <span className="rounded-full bg-butter px-2 py-0.5 font-bold text-ink">ISIF GOLD</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-subtle p-2">
            <div className="font-display text-sm font-extrabold text-ink">88%</div>
            <div className="font-mono text-[9px] text-muted">BAT</div>
          </div>
          <div className="rounded-xl bg-subtle p-2">
            <div className="font-display text-sm font-extrabold text-vermilion">0.74</div>
            <div className="font-mono text-[9px] text-muted">M/S</div>
          </div>
          <div className="rounded-xl bg-subtle p-2">
            <div className="font-display text-sm font-extrabold text-forest">1.4m</div>
            <div className="font-mono text-[9px] text-muted">CLR</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-vermilion/20 bg-white p-4 shadow-[0_6px_20px_rgba(255,90,38,0.09)]">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#C2410C]">
        <span>UGV · ATP Biawak</span>
        <span className="rounded-full bg-vermilion-soft px-2 py-0.5 font-bold">I2ASPO GOLD</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-ink p-3 font-mono text-[11px] text-canvas">
        <span className="text-butter">CAM_01: LOCKED</span>
        <span className="text-pistachio">READY</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
        <div className="h-full w-4/5 rounded-full bg-vermilion" />
      </div>
    </div>
  );
}
