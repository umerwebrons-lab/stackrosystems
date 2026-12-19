"use client";
import { useState } from "react";
import { SavingsCalculator } from "./SavingsCalculator";
import { SystemDesigner } from "./SystemDesigner";
import { BuildEstimator, FormationCompare, GrowBundle } from "./Tools";

const tabs = [
  { id: "design", label: "System designer", el: <SystemDesigner /> },
  { id: "time", label: "Cost of manual work", el: <SavingsCalculator /> },
  { id: "build", label: "Software estimate", el: <BuildEstimator /> },
  { id: "launch", label: "US or UK company", el: <FormationCompare /> },
  { id: "grow", label: "Social media bundle", el: <GrowBundle /> },
];

export function ToolTabs() {
  const [tab, setTab] = useState("design");
  return (
    <div>
      <div role="tablist" aria-label="Planners" className="no-scrollbar mb-10 flex gap-7 overflow-x-auto border-b border-line">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => setTab(t.id)}
            className={`whitespace-nowrap border-b-2 pb-3 font-medium transition-colors ${tab === t.id ? "border-accent" : "border-transparent text-muted hover:text-fg"}`}>{t.label}</button>
        ))}
      </div>
      {tabs.map((t) => tab === t.id && <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`}>{t.el}</div>)}
    </div>
  );
}
