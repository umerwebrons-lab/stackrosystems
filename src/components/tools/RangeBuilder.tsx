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

  const summary = `${title}: ${lines.join(", ") || "no options"}${factors ? ` (${factor})` : ""}, planning range ${fmt(lo)} to ${fmt(hi)} ${unit}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-8">
        {subtitle && <p className="text-muted">{subtitle}</p>}
        {groups.map((g) => (
          <fieldset key={g.key}>
            <legend className="mb-3 font-medium">{g.title}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {g.options.map((o) => {
                const on = sel[g.key].includes(o.id);
                return (
                  <label key={o.id} className={`flex items-start gap-3 rounded-lg border p-4 transition-colors ${on ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-line-strong"}`}>
                    <input type={g.mode === "single" ? "radio" : "checkbox"} name={g.key} checked={on} onChange={() => toggle(g, o.id)} className="mt-1 accent-[var(--accent)]" />
                    <span>
                      <span className="block font-medium text-fg">{o.label}</span>
                      {o.hint && <span className="block text-sm text-muted">{o.hint}</span>}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        {factors && (
          <fieldset>
            <legend className="mb-3 font-medium">Scope</legend>
            <div className="flex flex-wrap gap-3">
              {factors.map((f) => (
                <label key={f.id} className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-accent ${factor === f.id ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:border-line-strong"}`}>
                  <input type="radio" name="scope" className="sr-only" checked={factor === f.id} onChange={() => setFactor(f.id)} />
                  {f.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <aside className="window h-fit p-6 lg:sticky lg:top-24" aria-live="polite">
        <p className="label">Indicative estimate</p>
        <p className="mt-3 text-[1.7rem] font-medium leading-tight tracking-tight tabular-nums">{hi ? `${fmt(lo)} to ${fmt(hi)}` : "Nothing selected yet"}</p>
        {unit && hi > 0 && <p className="text-sm text-muted">{unit}</p>}
        <ul className="mt-5 space-y-1 text-sm text-fg/80">
          {lines.length ? lines.map((l) => <li key={l}>{l}</li>) : <li className="text-muted">Select options to begin.</li>}
        </ul>
        <Link href={{ pathname: "/contact", query: { interest: vertical, summary } }} className="btn btn-solid mt-6 w-full">
          Request this proposal
        </Link>
        <p className="mt-4 text-xs text-muted">{disclaimer}</p>
      </aside>
    </div>
  );
}
