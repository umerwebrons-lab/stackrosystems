"use client";
import { useState } from "react";

type Deal = { id: number; co: string; value: number; owner: string; age: string };
const STAGES = ["New lead", "Qualified", "Proposal", "Won"] as const;
const tone = ["var(--c2)", "var(--c3)", "var(--c4)", "var(--c1)"];

const seed: Deal[][] = [
  [
    { id: 1, co: "Harbor & Pine Interiors", value: 18400, owner: "AK", age: "2d" },
    { id: 2, co: "Northwind Dental", value: 9200, owner: "SR", age: "4d" },
    { id: 3, co: "Kettle Coffee Co.", value: 6800, owner: "AK", age: "1d" },
  ],
  [
    { id: 4, co: "Brightside Logistics", value: 42000, owner: "JM", age: "6d" },
    { id: 5, co: "Atlas Fitness Clubs", value: 23500, owner: "SR", age: "3d" },
  ],
  [
    { id: 6, co: "Meridian Realty", value: 61000, owner: "JM", age: "9d" },
    { id: 7, co: "Olive & Ash Kitchen", value: 14900, owner: "AK", age: "5d" },
  ],
  [{ id: 8, co: "Fernhill Clinics", value: 38600, owner: "SR", age: "today" }],
];

// What the system does by itself when a deal reaches each stage.
const AUTOMATION = ["", "call scheduled and a briefing note written for the owner", "proposal drafted from the call notes, ready to review", "invoice raised and onboarding tasks created"];

const money = (n: number) => "$" + n.toLocaleString("en-US");

/** Concept CRM: click a deal to move it to the next stage. */
export function CrmDemo() {
  const [cols, setCols] = useState(seed);
  const [note, setNote] = useState("Move a deal to see what the system does next");
  const [flash, setFlash] = useState<number | null>(null);
  const advance = (ci: number, id: number) => {
    if (ci === STAGES.length - 1) return;
    setCols((c) => {
      const next = c.map((x) => [...x]);
      const i = next[ci].findIndex((d) => d.id === id);
      const [d] = next[ci].splice(i, 1);
      next[ci + 1].unshift(d);
      return next;
    });
    setNote(`${cols[ci].find((d) => d.id === id)?.co}: ${AUTOMATION[ci + 1]}`);
    setFlash(id);
    setTimeout(() => setFlash(null), 900);
  };
  const open = cols.slice(0, 3).flat().reduce((a, d) => a + d.value, 0);
  const won = cols[3].reduce((a, d) => a + d.value, 0);

  return (
    <div className="ui flex h-full w-full">
      <aside className="ui-line hidden w-44 shrink-0 flex-col gap-1 border-r p-4 lg:flex">
        <div className="mb-4 flex items-center gap-2 font-semibold"><span className="h-5 w-5 rounded-md" style={{ background: "var(--c3)" }} />Relay CRM</div>
        {["Pipeline", "Contacts", "Companies", "Tasks", "Reports", "Automations"].map((x, i) => (
          <div key={x} className={`rounded-md px-2.5 py-1.5 ${i === 0 ? "ui-soft font-medium" : "ui-muted"}`}>{x}</div>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="ui-line flex items-center justify-between border-b px-5 py-3">
          <div className="font-semibold">Sales pipeline</div>
          <div className="ui-soft ui-muted hidden rounded-md px-3 py-1.5 sm:block">Search deals, people, companies</div>
        </div>
        <div className="grid grid-cols-3 gap-3 px-5 pt-4">
          {[["Open pipeline", money(open)], ["Won this month", money(won)], ["Win rate", `${Math.round((cols[3].length / 8) * 100)}%`]].map(([k, v]) => (
            <div key={k} className="ui-soft rounded-lg p-3">
              <div className="ui-muted text-[11px]">{k}</div>
              <div className="mt-1 text-lg font-semibold tabular-nums">{v}</div>
            </div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-3 p-5">
          {STAGES.map((s, ci) => (
            <div key={s} className="flex min-w-0 flex-col gap-2">
              <div className="flex items-center gap-2 text-[12px] font-medium">
                <span className="h-2 w-2 rounded-full" style={{ background: tone[ci] }} />{s}<span className="ui-muted">{cols[ci].length}</span>
              </div>
              {cols[ci].map((d) => (
                <button key={d.id} type="button" onClick={() => advance(ci, d.id)} disabled={ci === 3}
                  className="ui-line rounded-lg border bg-[inherit] p-2.5 text-left transition-colors enabled:hover:border-accent disabled:cursor-default"
                  style={flash === d.id ? { boxShadow: `0 0 0 2px ${tone[ci]}` } : undefined}
                  aria-label={ci < 3 ? `Move ${d.co} to ${STAGES[ci + 1]}` : `${d.co}, won`}>
                  <div className="truncate text-[12px] font-medium">{d.co}</div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-[12px] tabular-nums">{money(d.value)}</span>
                    <span className="ui-muted flex items-center gap-1 text-[10px]">{d.age}
                      <span className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-semibold text-white" style={{ background: tone[ci] }}>{d.owner}</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="ui-line ui-soft flex items-center gap-2.5 border-t px-5 py-3" aria-live="polite"><span className="h-2 w-2 shrink-0 rounded-full bg-live" /><span className="truncate"><b className="font-medium">Automation</b> <span className="ui-muted">{note}</span></span></div>
      </div>
    </div>
  );
}
