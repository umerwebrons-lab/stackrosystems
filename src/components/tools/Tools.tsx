"use client";
import Link from "next/link";
import { useState } from "react";
import { RangeBuilder } from "./RangeBuilder";
import { buildTypes, buildAddons, complexity, formations, launchExtras, growPlatforms, growServices, fmt, sumRange } from "@/data/pricing";

const DISC = "Placeholder planning range, not a quote. Final pricing is confirmed in a written proposal.";

export function BuildEstimator() {
  return (
    <RangeBuilder
      title="Build estimator"
      subtitle="Choose what you need built; see a planning range instantly."
      vertical="build"
      disclaimer={DISC}
      factors={complexity}
      groups={[
        { key: "type", title: "Project type", mode: "single", options: buildTypes },
        { key: "addons", title: "Add-ons", mode: "multi", options: buildAddons },
      ]}
    />
  );
}

export function GrowBundle() {
  return (
    <RangeBuilder
      title="Social media bundle"
      subtitle="Personalise a monthly marketing bundle."
      vertical="grow"
      unit="per month, excluding ad spend"
      disclaimer={DISC}
      groups={[
        { key: "platforms", title: "Platforms", mode: "multi", options: growPlatforms },
        { key: "services", title: "Services", mode: "multi", options: growServices },
      ]}
    />
  );
}

export function FormationCompare() {
  const [extras, setExtras] = useState<string[]>([]);
  const [ex0, ex1] = sumRange(launchExtras, extras);
  const toggle = (id: string) => setExtras((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));
  return (
    <div>
      <h3 className="text-2xl font-semibold text-white">Compare formation options</h3>
      <p className="mt-1 text-slate-soft">US LLC or UK LTD — side by side.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {formations.map((f) => (
          <article key={f.id} className="rounded-2xl border border-white/10 bg-ink-2 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo">{f.jurisdiction}</p>
            <h4 className="mt-2 text-xl font-semibold text-white">{f.name}</h4>
            <p className="mt-2 text-sm text-slate-soft">{f.summary}</p>
            <p className="mt-4 text-2xl font-semibold grad-text">{fmt(f.serviceFee[0] + ex0)} – {fmt(f.serviceFee[1] + ex1)}</p>
            <p className="text-xs text-slate-soft">Stackro service fee estimate; government filing fees are separate and vary.</p>
            <h5 className="mt-5 text-sm font-semibold text-white">Best for</h5>
            <ul className="mt-1 space-y-1 text-sm text-white/80">{f.bestFor.map((b) => <li key={b}>› {b}</li>)}</ul>
            <h5 className="mt-4 text-sm font-semibold text-white">Consider</h5>
            <ul className="mt-1 space-y-1 text-sm text-white/80">{f.considerations.map((b) => <li key={b}>› {b}</li>)}</ul>
            <p className="mt-4 text-sm text-slate-soft">Timeline: {f.timeline}</p>
            <Link href={{ pathname: "/contact", query: { interest: "launch", summary: `${f.name} formation + ${extras.length} extras — indicative ${fmt(f.serviceFee[0] + ex0)}–${fmt(f.serviceFee[1] + ex1)}` } }} className="mt-5 inline-block rounded-full bg-cyan px-5 py-2 text-sm font-semibold text-ink hover:bg-white">
              Start {f.name} enquiry
            </Link>
          </article>
        ))}
      </div>
      <fieldset className="mt-6">
        <legend className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan">Optional extras</legend>
        <div className="flex flex-wrap gap-3">
          {launchExtras.map((o) => (
            <label key={o.id} className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${extras.includes(o.id) ? "border-cyan bg-cyan/10 text-white" : "border-white/15 text-white/80"}`}>
              <input type="checkbox" className="sr-only" checked={extras.includes(o.id)} onChange={() => toggle(o.id)} />
              {o.label}{o.hint ? ` (${o.hint.toLowerCase()})` : ""}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-4 text-xs text-slate-soft">{DISC} Not legal or tax advice.</p>
    </div>
  );
}
