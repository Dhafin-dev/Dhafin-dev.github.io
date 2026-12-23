import React from "react";
import { LEADERSHIP_ITEMS } from "@/data/portfolio";

export function LeadershipGrid({ interactive = false }: { interactive?: boolean }) {
  return (
    <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {LEADERSHIP_ITEMS.map((item) => (
        <article
          key={`${item.role}-${item.org}`}
          className={`rounded-3xl border border-hairline bg-surface p-6 ${
            interactive ? "transition-transform duration-200 hover:-translate-y-0.5" : ""
          }`}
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
  );
}
