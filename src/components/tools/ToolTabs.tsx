"use client";
import { useState } from "react";
import { BuildEstimator, FormationCompare, GrowBundle } from "./Tools";

const tabs = [
  { id: "build", label: "Build estimator", el: <BuildEstimator /> },
  { id: "launch", label: "Formation compare", el: <FormationCompare /> },
  { id: "grow", label: "Social bundle", el: <GrowBundle /> },
] as const;

export function ToolTabs({ initial = "build" }: { initial?: string }) {
  const [tab, setTab] = useState(initial);
  return (
    <div>
      <div role="tablist" aria-label="Tools" className="mb-10 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => setTab(t.id)}
            className={`rounded-full border px-5 py-2 text-sm transition ${tab === t.id ? "border-cyan bg-cyan text-ink" : "border-white/15 text-white hover:border-white/40"}`}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => tab === t.id && <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`}>{t.el}</div>)}
    </div>
  );
}
