"use client";

import { useState } from "react";

export type HeroTab = {
  label: string;
  prompt: string;
  items: [string, string][];
  visual: React.ReactNode;
};

// Hero example on the landing page: one tab per core tool (promotion, newsletter, blog post).
export function HeroTabs({ tabs }: { tabs: HeroTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="min-w-0 flex-1 basis-[30rem] space-y-3 rounded-2xl border border-indigo-100 bg-white/70 p-5 shadow-sm">
      <div role="tablist" aria-label="AI 도구 예시" className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`hero-tab-${i}`}
            aria-selected={i === active}
            aria-controls="hero-tab-panel"
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              i === active ? "bg-indigo-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="hero-tab-panel" role="tabpanel" aria-labelledby={`hero-tab-${active}`} className="space-y-3">
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700">
          &ldquo;{tab.prompt}&rdquo;
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {tab.items.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <span className="h-2 w-2 rounded-full bg-indigo-500" aria-hidden="true" />
                {t}
              </div>
              <p className="mt-1 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        {tab.visual}
      </div>
    </div>
  );
}
