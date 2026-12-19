"use client";
import { useState } from "react";
import { CrmDemo } from "./CrmDemo";
import { AnalyticsDemo } from "./AnalyticsDemo";
import { MobileDemo } from "./MobileDemo";
import { PosDemo } from "./PosDemo";

const products = [
  { id: "crm", label: "CRM", note: "Click a deal to move it. The CRM does the follow-up work and tells you what it did.", el: <CrmDemo />, size: "min-w-[46rem] h-[31rem]" },
  { id: "web", label: "Web application", note: "Change the period or run your pointer along the chart.", el: <AnalyticsDemo />, size: "min-w-[38rem]" },
  { id: "mobile", label: "Mobile apps", note: "Add a drink to the basket and watch the loyalty card fill.", el: <MobileDemo />, size: "h-[33rem]" },
  { id: "pos", label: "Point of sale", note: "Tap the menu to build an order.", el: <PosDemo />, size: "min-w-[42rem] h-[25rem]" },
];

/** Working interface studies with fictional data. Labelled as such on the page. */
export function Products() {
  const [i, setI] = useState(0);
  const p = products[i];
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div role="tablist" aria-label="Product examples" className="no-scrollbar flex gap-1 overflow-x-auto rounded-lg bg-subtle p-1">
          {products.map((x, n) => (
            <button key={x.id} type="button" role="tab" id={`product-${x.id}`} aria-selected={n === i} aria-controls="product-panel" onClick={() => setI(n)}
              className={`whitespace-nowrap rounded-md px-4 py-2 text-[15px] font-medium transition-colors ${n === i ? "bg-surface shadow-sm" : "text-muted hover:text-fg"}`}>{x.label}</button>
          ))}
        </div>
        <p className="max-w-[46ch] text-[15px] text-muted">{p.note}</p>
      </div>
      <div id="product-panel" role="tabpanel" aria-labelledby={`product-${p.id}`} className="window mt-6">
        <div className={`no-scrollbar overflow-x-auto ${p.id === "mobile" ? "bg-subtle py-12" : ""}`}><div key={p.id} className={`appear ${p.size}`}>{p.el}</div></div>
      </div>
      <p className="mt-4 text-[13px] text-muted">Interface studies made in-house with fictional businesses. They are not client projects.</p>
    </div>
  );
}
