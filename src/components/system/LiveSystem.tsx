"use client";
import { useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { scenarios, type SysNode } from "./scenarios";
import { Check, Icon } from "./icons";

/* Canvas geometry, in a 1200 × 284 space. Nodes are placed by percentage so the graph scales as one piece. */
const W = 1200, H = 284, NW = 166, NH = 74;
const POS = [[22, 142], [220, 142], [418, 142], [616, 142], [814, 66], [814, 218], [1012, 142]] as const; // [left, centreY]
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]] as const;
const STEP_MS = 1150, END_MS = 3200, ASK_MS = 9000;

const edgePath = (a: number, b: number) => {
  const x1 = POS[a][0] + NW, y1 = POS[a][1], x2 = POS[b][0], y2 = POS[b][1], m = (x1 + x2) / 2;
  return `M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`;
};

type State = { scn: number; run: number; step: number; choice: "yes" | "no" | null };
type Action = { t: "next" } | { t: "scenario"; i: number } | { t: "choose"; c: "yes" | "no" };

function reducer(s: State, a: Action): State {
  if (a.t === "scenario") return { scn: a.i, run: 0, step: 0, choice: null };
  if (a.t === "choose") return { ...s, choice: a.c, step: s.step + 1 };
  if (s.step < 5) return { ...s, step: s.step + 1 };
  return { ...s, run: (s.run + 1) % scenarios[s.scn].runs.length, step: 0, choice: null };
}

const mq = "(prefers-reduced-motion: reduce)";
const useReduced = () => useSyncExternalStore(
  (cb) => { const m = matchMedia(mq); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
  () => matchMedia(mq).matches, () => false,
);

type Status = "idle" | "running" | "done" | "off";

function StatusMark({ status }: { status: Status }) {
  if (status === "running") return <span className="spin block h-3.5 w-3.5 rounded-full border-2 border-line-strong border-t-live" />;
  if (status === "done") return <span className="grid h-4 w-4 place-items-center rounded-full bg-accent text-accent-fg"><Check /></span>;
  return <span className="block h-2 w-2 rounded-full bg-line-strong" />;
}

function NodeCard({ node, status, person }: { node: SysNode; status: Status; person: boolean }) {
  const ring = status === "running" ? (person ? "border-warn" : "border-live") : status === "done" ? "border-accent/50" : "border-line";
  return (
    <div className={`flex h-full w-full items-center gap-2.5 rounded-lg border bg-surface px-2.5 transition-colors duration-300 ${ring} ${status === "off" ? "opacity-45" : ""}`}>
      <span className={`shrink-0 transition-colors ${status === "idle" || status === "off" ? "text-muted" : person ? "text-warn" : "text-accent"}`}><Icon name={node.icon} size={18} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-medium leading-tight">{node.title}</span>
        <span className="mt-0.5 block text-[12px] leading-tight text-muted">{node.where}</span>
      </span>
      <span className="shrink-0"><StatusMark status={status} /></span>
    </div>
  );
}

/** A working model of a Stackro automation. Runs on sample data; pauses for the visitor when judgement is needed. */
export function LiveSystem() {
  const [s, dispatch] = useReducer(reducer, { scn: 0, run: 0, step: 0, choice: null });
  const reduced = useReduced();
  const [userPlay, setUserPlay] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const playing = userPlay ?? !reduced;

  const scn = scenarios[s.scn];
  const run = scn.runs[s.run];
  const path = run.auto ? [0, 1, 2, 3, 4, 6] : [0, 1, 2, 3, 5, 6];
  const current = path[s.step];
  const asking = current === 5 && !s.choice;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = setTimeout(() => dispatch(asking ? { t: "choose", c: "yes" } : { t: "next" }), asking ? ASK_MS : s.step === 5 ? END_MS : STEP_MS);
    return () => clearTimeout(id);
  }, [playing, visible, asking, s]);

  const status = (n: number): Status => {
    const at = path.indexOf(n as 0);
    if (at === -1) return s.step >= 3 ? "off" : "idle";
    if (at < s.step || (at === 5 && s.step === 5)) return "done";
    return at === s.step ? "running" : "idle";
  };
  const edgeOn = (a: number, b: number) => {
    const i = path.indexOf(a as 0);
    return i !== -1 && path[i + 1] === b && s.step > i;
  };
  const lines = run.log.slice(0, s.step + 1).map((l, i) => (i === 5 && s.choice === "no" && run.ask ? run.ask.held : l));

  return (
    <div ref={root} className="window">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-3 py-2">
        <div role="group" aria-label="Choose a process" className="no-scrollbar flex gap-1 overflow-x-auto">
          {scenarios.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={i === s.scn} onClick={() => dispatch({ t: "scenario", i })}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${i === s.scn ? "bg-accent-soft text-accent" : "text-muted hover:text-fg"}`}>{x.tab}</button>
          ))}
        </div>
        <div className="flex items-center gap-4 px-1 text-[13px] text-muted">
          <span>Simulation with sample data</span>
          <button type="button" onClick={() => setUserPlay(!playing)} className="font-medium text-fg hover:text-accent">{playing ? "Pause" : "Run"}</button>
        </div>
      </div>

      {/* Graph, wide screens */}
      <div className="relative hidden bg-subtle min-[1080px]:block" style={{ aspectRatio: `${W}/${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
          {EDGES.map(([a, b]) => <path key={`b${a}${b}`} d={edgePath(a, b)} fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />)}
          {EDGES.map(([a, b]) => <path key={`${s.scn}${s.run}${a}${b}`} d={edgePath(a, b)} pathLength={1} fill="none" stroke="var(--accent)" strokeWidth="2" className={`edge ${edgeOn(a, b) ? "edge-on" : ""}`} />)}
        </svg>
        <span className="absolute text-[12px] text-muted" style={{ right: "33.6%", top: "15%" }}>Yes</span>
        <span className="absolute text-[12px] text-muted" style={{ right: "33.6%", top: "79%" }}>Not sure</span>
        {scn.nodes.map((n, i) => (
          <div key={i} className="absolute" style={{ left: `${(POS[i][0] / W) * 100}%`, top: `${((POS[i][1] - NH / 2) / H) * 100}%`, width: `${(NW / W) * 100}%`, height: `${(NH / H) * 100}%` }}>
            <NodeCard node={n} status={status(i)} person={i === 5} />
          </div>
        ))}
      </div>

      {/* Steps, small screens */}
      <ol className="grid gap-2 bg-subtle sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3 p-3 min-[1080px]:hidden">
        {path.map((n) => <li key={n} className="h-[58px]"><NodeCard node={scn.nodes[n]} status={status(n)} person={n === 5} /></li>)}
      </ol>

      <div className="grid border-t border-line md:grid-cols-[1.1fr_1.2fr_1.1fr]">
        <div className="p-5">
          <p className="text-[13px] text-muted">Working on</p>
          <p className="mt-0.5 font-medium">{run.subject}</p>
          <dl className="mt-3 grid min-h-[5.5rem] grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
            {run.fields.map(([k, v]) => (
              <div key={k}><dt className="text-muted">{k}</dt>
                <dd className={s.step >= 1 ? "appear font-medium" : "my-1 h-3 w-20 rounded bg-line"}>{s.step >= 1 ? v : ""}</dd></div>
            ))}
          </dl>
        </div>
        <div className="border-line p-5 max-md:border-t md:border-l">
          <p className="text-[13px] text-muted">What happened</p>
          <ol className="mt-2 min-h-[8.6rem] space-y-1 font-mono text-[12px] leading-[1.45]">
            {lines.map((l, i) => <li key={`${s.run}${i}`} className={`appear flex gap-3 ${i === lines.length - 1 ? "text-fg" : "text-muted"}`}><span className="tabular-nums opacity-60">{i + 1}</span>{l}</li>)}
          </ol>
        </div>
        <div className="min-h-[11.5rem] border-line p-5 max-md:border-t md:border-l" aria-live="polite">
          {asking && run.ask ? (
            <div className="appear -m-2 rounded-lg bg-warn-soft p-3.5">
              <p className="text-[13px] font-medium text-warn">Your decision needed</p>
              <p className="mt-1 text-[15px] font-medium leading-snug">{run.ask.question}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="btn btn-solid !px-3 !py-2 !text-[13px]" onClick={() => dispatch({ t: "choose", c: "yes" })}>{run.ask.yes}</button>
                <button type="button" className="btn btn-line !px-3 !py-2 !text-[13px]" onClick={() => dispatch({ t: "choose", c: "no" })}>{run.ask.no}</button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-[13px] text-muted">Human time needed</p>
              <p className="mt-0.5 font-medium">{s.step < 3 ? "None so far" : run.auto ? "None. The rules covered it." : "One decision. The rest was done for you."}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">The system handles what your rules cover and brings you the cases that need judgement.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
