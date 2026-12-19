"use client";
import Link from "next/link";
import { useState } from "react";
import { blueprint, jobs, oversight, tools, triggers, type Answers } from "@/data/blueprint";

function Choice({ type, name, label, on, change }: { type: "radio" | "checkbox"; name: string; label: string; on: boolean; change: () => void }) {
  return (
    <label className={`rounded-lg border px-3.5 py-2 text-[15px] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${on ? "border-accent bg-accent-soft text-accent" : "border-line-strong bg-surface hover:border-fg"}`}>
      <input type={type} name={name} checked={on} onChange={change} className="sr-only" />{label}
    </label>
  );
}
const Question = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <fieldset><legend className="mb-3 font-medium">{title}</legend><div className="flex flex-wrap gap-2">{children}</div></fieldset>
);

/** Visitor describes a process; the outline of its system is drawn layer by layer as they choose. */
export function SystemDesigner() {
  const [a, setA] = useState<Answers>({ trigger: "email", jobs: ["read", "match", "update"], tools: ["Accounting", "Team chat"], oversight: "some" });
  const flip = (k: "jobs" | "tools", v: string) => setA((s) => ({ ...s, [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] }));
  const { layers, run, summary } = blueprint(a);

  return (
    <div className="window grid !shadow-none lg:grid-cols-[1fr_1.25fr]">
      <div className="space-y-8 p-6 md:p-9">
        <Question title="What starts the work?">{triggers.map((t) => <Choice key={t.id} type="radio" name="trigger" label={t.label} on={a.trigger === t.id} change={() => setA({ ...a, trigger: t.id })} />)}</Question>
        <Question title="What has to happen?">{jobs.map((j) => <Choice key={j.id} type="checkbox" name="jobs" label={j.label} on={a.jobs.includes(j.id)} change={() => flip("jobs", j.id)} />)}</Question>
        <Question title="Which tools are involved?">{tools.map((t) => <Choice key={t} type="checkbox" name="tools" label={t} on={a.tools.includes(t)} change={() => flip("tools", t)} />)}</Question>
        <Question title="What should a person decide?">{oversight.map((o) => <Choice key={o.id} type="radio" name="oversight" label={o.label} on={a.oversight === o.id} change={() => setA({ ...a, oversight: o.id })} />)}</Question>
      </div>
      <div className="flex flex-col border-line bg-subtle p-6 max-lg:border-t md:p-9 lg:border-l">
        <h3 className="font-medium">Your system, layer by layer</h3>
        <dl className="relative mt-4 space-y-2">
          {layers.map((l, i) => (
            <div key={l.name} className="grid min-h-[3.6rem] items-center gap-x-4 gap-y-2 rounded-lg border border-line bg-surface p-3 sm:grid-cols-[8.5rem_1fr]">
              <dt className="flex items-center gap-2.5 text-[15px] font-medium"><span className="h-2 w-5 rounded-full" style={{ background: `var(--c${i + 1})` }} aria-hidden />{l.name}</dt>
              <dd className="flex flex-wrap gap-1.5 text-[13px]">
                {l.parts.map((p) => <span key={p} className="appear rounded-md bg-subtle px-2.5 py-1">{p}</span>)}
                {!l.parts.length && <span className="appear text-muted">Not needed. Fixed rules cover this, which is simpler to check.</span>}
              </dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-8 font-medium">What happens each time</h3>
        <ol className="mt-3 text-[15px]" aria-live="polite">
          {run.map((r, i) => <li key={r} className="appear grid grid-cols-[1.75rem_1fr] py-1"><span className="text-muted tabular-nums">{i + 1}</span>{r}</li>)}
        </ol>
        <div className="mt-auto pt-8">
          <Link href={{ pathname: "/contact", query: { interest: "automation", summary } }} className="btn btn-solid">Send us this outline</Link>
          <p className="mt-4 max-w-[52ch] text-[13px] text-muted">A starting point for a conversation. The real design follows a review of how the work is done today.</p>
        </div>
      </div>
    </div>
  );
}
