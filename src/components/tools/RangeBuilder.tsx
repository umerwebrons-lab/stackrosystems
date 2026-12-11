"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { fmt, sumRange, type Option } from "@/data/pricing";

export interface Group { key: string; title: string; mode: "single" | "multi"; options: Option[] }

interface Props {
  title: string;
  subtitle?: string;
  groups: Group[];
  factors?: { id: string; label: string; factor: number }[];
  unit?: string; // e.g. "/ month"
  vertical: string;
  disclaimer: string;
}

/** Generic interactive configurator: pick options, get a live indicative range, send it as a proposal request. */
export function RangeBuilder({ title, subtitle, groups, factors, unit = "", vertical, disclaimer }: Props) {
  const [sel, setSel] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(groups.map((g) => [g.key, g.mode === "single" ? [g.options[0].id] : []])),
  );
  const [factor, setFactor] = useState(factors?.[1]?.id ?? factors?.[0]?.id);

  const toggle = (g: Group, id: string) =>
    setSel((s) => ({
      ...s,
      [g.key]: g.mode === "single" ? [id] : s[g.key].includes(id) ? s[g.key].filter((x) => x !== id) : [...s[g.key], id],
    }));

  const { lo, hi, lines } = useMemo(() => {
    const f = factors?.find((x) => x.id === factor)?.factor ?? 1;
    let lo = 0, hi = 0;
    const lines: string[] = [];
    for (const g of groups) {
      const [a, b] = sumRange(g.options, sel[g.key]);
      lo += a; hi += b;
      g.options.filter((o) => sel[g.key].includes(o.id)).forEach((o) => lines.push(o.label));
    }
    return { lo: Math.round((lo * f) / 10) * 10, hi: Math.round((hi * f) / 10) * 10, lines };
  }, [sel, factor, groups, factors]);

  const summary = `${title}: ${lines.join(", ") || "no options"}${factors ? ` (${factor})` : ""} — indicative ${fmt(lo)}–${fmt(hi)}${unit}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-1 text-slate-soft">{subtitle}</p>}
        </div>
        {groups.map((g) => (
          <fieldset key={g.key}>
            <legend className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan">{g.title}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {g.options.map((o) => {
                const on = sel[g.key].includes(o.id);
                return (
                  <label key={o.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${on ? "border-cyan bg-cyan/10" : "border-white/10 bg-ink-2 hover:border-white/30"}`}>
                    <input type={g.mode === "single" ? "radio" : "checkbox"} name={g.key} checked={on} onChange={() => toggle(g, o.id)} className="mt-1 accent-cyan" />
                    <span>
                      <span className="block font-medium text-white">{o.label}</span>
                      {o.hint && <span className="block text-sm text-slate-soft">{o.hint}</span>}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        {factors && (
          <fieldset>
            <legend className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan">Scope</legend>
            <div className="flex flex-wrap gap-3">
              {factors.map((f) => (
                <label key={f.id} className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition ${factor === f.id ? "border-cyan bg-cyan text-ink" : "border-white/15 text-white hover:border-white/40"}`}>
                  <input type="radio" name="scope" className="sr-only" checked={factor === f.id} onChange={() => setFactor(f.id)} />
                  {f.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <aside className="h-fit rounded-2xl border border-white/10 bg-ink-2 p-6 lg:sticky lg:top-24" aria-live="polite">
        <p className="font-mono text-xs uppercase tracking-widest text-slate-soft">Indicative estimate</p>
        <p className="mt-3 text-3xl font-semibold grad-text">{fmt(lo)} – {fmt(hi)}</p>
        {unit && <p className="text-sm text-slate-soft">{unit}</p>}
        <ul className="mt-5 space-y-1 text-sm text-white/80">
          {lines.length ? lines.map((l) => <li key={l}>› {l}</li>) : <li className="text-slate-soft">Select options to begin.</li>}
        </ul>
        <Link href={{ pathname: "/contact", query: { interest: vertical, summary } }} className="mt-6 block rounded-full bg-cyan px-5 py-3 text-center font-semibold text-ink transition hover:bg-white">
          Request this proposal
        </Link>
        <p className="mt-4 text-xs text-slate-soft">{disclaimer}</p>
      </aside>
    </div>
  );
}
