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
      subtitle="Choose what you need built. The planning range updates as you go."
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
      subtitle="Choose the platforms and services you want each month."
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
      <div className="grid gap-5 md:grid-cols-2">
        {formations.map((f) => (
          <article key={f.id} className="rounded-xl border border-line bg-surface p-6 md:p-8">
            <p className="label">{f.jurisdiction}</p>
            <h3 className="mt-1 text-2xl font-medium tracking-tight">{f.name}</h3>
            <p className="mt-2 text-sm text-muted">{f.summary}</p>
            <p className="mt-5 text-2xl font-medium tracking-tight tabular-nums">{fmt(f.serviceFee[0] + ex0)} to {fmt(f.serviceFee[1] + ex1)}</p>
            <p className="text-xs text-muted">Stackro service fee estimate; government filing fees are separate and vary.</p>
            <h4 className="mt-5 text-sm font-semibold text-fg">Best for</h4>
            <ul className="mt-2 text-sm text-muted">{f.bestFor.map((b) => <li key={b} className="border-t border-line py-1.5">{b}</li>)}</ul>
            <h4 className="mt-4 text-sm font-semibold text-fg">Consider</h4>
            <ul className="mt-2 text-sm text-muted">{f.considerations.map((b) => <li key={b} className="border-t border-line py-1.5">{b}</li>)}</ul>
            <p className="mt-4 text-sm text-muted">Timeline: {f.timeline}</p>
            <Link href={{ pathname: "/contact", query: { interest: "launch", summary: `${f.name} formation + ${extras.length} extras, planning range ${fmt(f.serviceFee[0] + ex0)} to ${fmt(f.serviceFee[1] + ex1)}` } }} className="mt-5 btn btn-solid">
              Start {f.name} enquiry
            </Link>
          </article>
        ))}
      </div>
      <fieldset className="mt-6">
        <legend className="mb-3 font-medium">Optional extras</legend>
        <div className="flex flex-wrap gap-3">
          {launchExtras.map((o) => (
            <label key={o.id} className={`rounded-lg border px-4 py-2 text-sm has-focus-visible:outline-2 has-focus-visible:outline-accent ${extras.includes(o.id) ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:border-line-strong"}`}>
              <input type="checkbox" className="sr-only" checked={extras.includes(o.id)} onChange={() => toggle(o.id)} />
              {o.label}{o.hint ? ` (${o.hint.toLowerCase()})` : ""}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-4 text-xs text-muted">{DISC} Not legal or tax advice.</p>
    </div>
  );
}
