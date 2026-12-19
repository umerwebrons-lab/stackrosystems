"use client";
import { useMemo, useState } from "react";

const RANGES = { "7 days": 7, "30 days": 30, "90 days": 90 } as const;
type Range = keyof typeof RANGES;

// Deterministic pseudo-random series so server and client render the same chart.
function series(n: number, seed: number) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let v = 4200;
  return Array.from({ length: n }, (_, i) => (v = Math.max(1800, v + (rnd() - 0.42) * 700 + i * 6)));
}

/** Concept SaaS analytics app: switch ranges and hover the chart. */
export function AnalyticsDemo() {
  const [range, setRange] = useState<Range>("30 days");
  const [hover, setHover] = useState<number | null>(null);
  const data = useMemo(() => series(RANGES[range], RANGES[range] * 7 + 3), [range]);
  const W = 560, H = 190, max = Math.max(...data) * 1.08, min = Math.min(...data) * 0.85;
  const x = (i: number) => (i / (data.length - 1)) * W;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const path = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const total = data.reduce((a, b) => a + b, 0);
  const hv = hover ?? data.length - 1;

  return (
    <div className="ui flex h-full w-full flex-col">
      <div className="ui-line flex items-center justify-between border-b px-5 py-3">
        <div className="flex items-center gap-2 font-semibold"><span className="h-5 w-5 rounded-md" style={{ background: "var(--c1)" }} />Ledgerline</div>
        <div className="ui-soft flex rounded-lg p-0.5 text-[12px]" role="tablist" aria-label="Date range">
          {(Object.keys(RANGES) as Range[]).map((r) => (
            <button key={r} role="tab" aria-selected={r === range} onClick={() => { setRange(r); setHover(null); }}
              className={`rounded-md px-3 py-1 transition ${r === range ? "bg-[var(--surface)] font-medium shadow-sm" : "ui-muted"}`}>{r}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-6 px-5 pt-5">
        <div><div className="ui-muted text-[11px]">Revenue</div><div className="text-2xl font-semibold tabular-nums">${Math.round(total).toLocaleString("en-US")}</div></div>
        <div><div className="ui-muted text-[11px]">Active subscriptions</div><div className="text-2xl font-semibold tabular-nums">{(1240 + RANGES[range] * 3).toLocaleString("en-US")}</div></div>
        <div><div className="ui-muted text-[11px]">Churn</div><div className="text-2xl font-semibold tabular-nums">{(2.4 - RANGES[range] / 200).toFixed(1)}%</div></div>
      </div>
      <div className="relative px-5 pt-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" onMouseLeave={() => setHover(null)} role="img" aria-label={`Daily revenue over the last ${range}`}>
          <defs>
            <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--c1)" stopOpacity=".28" /><stop offset="100%" stopColor="var(--c1)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="currentColor" strokeOpacity=".08" />)}
          <path d={`${path} L${W},${H} L0,${H} Z`} fill="url(#fill)" />
          <path d={path} fill="none" stroke="var(--c1)" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1={x(hv)} x2={x(hv)} y1="0" y2={H} stroke="currentColor" strokeOpacity=".2" strokeDasharray="3 3" />
          <circle cx={x(hv)} cy={y(data[hv])} r="5" fill="var(--c1)" stroke="var(--surface)" strokeWidth="2" />
          {data.map((_, i) => (
            <rect key={i} x={x(i) - W / data.length / 2} y="0" width={W / data.length} height={H} fill="transparent" onMouseEnter={() => setHover(i)} />
          ))}
        </svg>
        <div className="ui-soft pointer-events-none absolute top-2 rounded-md px-2.5 py-1.5 text-[11px] tabular-nums" style={{ left: `calc(${(hv / (data.length - 1)) * 86}% + 20px)` }}>
          Day {hv + 1}: <b>${Math.round(data[hv]).toLocaleString("en-US")}</b>
        </div>
      </div>
      <div className="mt-auto px-5 pb-4">
        <div className="ui-line ui-muted grid grid-cols-[1.6fr_1fr_1fr] border-b pb-1.5 text-[11px]"><span>Customer</span><span>Plan</span><span className="text-right">MRR</span></div>
        {[["Fernhill Clinics", "Scale", 1290], ["Brightside Logistics", "Growth", 640], ["Atlas Fitness Clubs", "Growth", 590]].map(([c, p, m]) => (
          <div key={c} className="ui-line grid grid-cols-[1.6fr_1fr_1fr] border-b py-2 text-[12px] last:border-0">
            <span className="truncate">{c}</span><span className="ui-muted">{p}</span><span className="text-right tabular-nums">${m.toLocaleString("en-US")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
