"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "./icons";

/* Ten jobs per frame: d done, w waiting, r running, x failing and retrying, h with a person, s skipped */
type Frame = [jobs: string, note: string];
const failures: { name: string; q: string; frames: Frame[] }[] = [
  { name: "A connected tool goes offline", q: "The accounting system stops answering halfway through the morning.", frames: [
    ["dddrwwwwww", "Invoices are going through as normal"], ["dddxwwwwww", "Accounting stops answering on invoice 4"], ["dddxwwwwww", "The system waits, then tries again. The rest stay in the queue"],
    ["dddxwwwwww", "Your team gets one message saying what is down and what is waiting"], ["ddddrwwwww", "Accounting is back. Work picks up at invoice 4"], ["dddddddddd", "All ten are done, and none was entered twice"]] },
  { name: "A document can’t be read", q: "One supplier sends a blurred photo instead of a PDF.", frames: [
    ["ddddrwwwww", "Invoices are going through as normal"], ["ddddxwwwww", "Invoice 5 is blurred. The system isn’t sure of the amount"], ["ddddhrwwww", "It goes to a person. The others don’t wait for it"],
    ["ddddhdddrw", "The queue keeps moving"], ["dddddddddr", "Someone types in the amount and invoice 5 continues"], ["dddddddddd", "All ten are done, with one minute of a person’s time"]] },
  { name: "The same order arrives twice", q: "A customer presses the button again because the page was slow.", frames: [
    ["dddrwwwwww", "Orders are going through as normal"], ["ddddrwwwww", "Order 5 looks the same as order 4"], ["ddddswwwww", "Same customer, basket and minute. The copy is set aside, not charged"],
    ["ddddsdddrw", "The rest continue"], ["ddddsddddd", "Nine orders shipped, one duplicate caught and logged"]] },
  { name: "A week’s work lands in an hour", q: "A campaign does better than expected.", frames: [
    ["rwwwwwwwww", "Ten times the usual orders arrive at once"], ["ddrrwwwwww", "The queue keeps them in order and nothing is dropped"], ["dddddrrrww", "More workers start, up to the limit you set"], ["dddddddddd", "The backlog clears and the extra workers stop"]] },
];
const look: Record<string, [string, string]> = {
  d: ["border-accent bg-accent text-accent-fg", "Done"], w: ["border-line-strong text-muted", "Waiting"], r: ["border-live text-fg", "Running"],
  x: ["border-warn text-warn border-dashed", "Retrying"], h: ["border-warn bg-warn-soft text-warn", "With a person"], s: ["border-line-strong bg-line text-muted line-through", "Set aside"],
};

/** Visitor breaks a running system and watches it cope. Simulation, labelled as such. */
export function FailureLab() {
  const [f, setF] = useState(0);
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const { frames, q } = failures[f];
  const [state, note] = frames[i];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || i >= frames.length - 1) return;
    const id = setTimeout(() => setI(i + 1), 1900);
    return () => clearTimeout(id);
  }, [seen, i, frames]);

  return (
    <div ref={root} className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
      <div role="group" aria-label="Choose what goes wrong" className="h-fit border-b border-line">
        {failures.map((x, n) => (
          <button key={x.name} type="button" aria-pressed={n === f} onClick={() => { setF(n); setI(0); }}
            className={`flex w-full items-center gap-3 border-t border-line py-4 text-left text-lg font-medium transition-colors ${n === f ? "" : "text-muted hover:text-fg"}`}>
            <span className={`h-2 w-2 shrink-0 rounded-full ${n === f ? "bg-warn" : "bg-line-strong"}`} aria-hidden />{x.name}
          </button>
        ))}
      </div>
      <div className="window p-5 !shadow-none md:p-8">
        <p className="min-h-[3rem] text-muted sm:min-h-0">{q}</p>
        <div className="mt-6 grid grid-cols-5 gap-2 md:gap-3" role="img" aria-label={[...state].map((c, n) => `${n + 1} ${look[c][1].toLowerCase()}`).join(", ")}>
          {[...state].map((c, n) => (
            <div key={n} className={`flex aspect-[5/4] flex-col justify-between rounded-lg border-2 p-2 transition-colors duration-300 md:p-3 ${look[c][0]}`}>
              <span className="flex items-center justify-between text-lg font-medium leading-none tabular-nums">{n + 1}
                {c === "d" && <Check />}{(c === "r" || c === "x") && <span className="spin h-3.5 w-3.5 rounded-full border-2 border-line-strong border-t-current" />}</span>
              <span className="text-[13px] leading-tight no-underline max-sm:sr-only">{look[c][1]}</span>
            </div>
          ))}
        </div>
        <p key={`${f}${i}`} aria-live="polite" className="appear mt-6 min-h-[3.500rem] text-xl font-medium tracking-tight">{note}</p>
        <div className="mt-4 flex items-center justify-between gap-6">
          <div className="flex gap-1.5" role="group" aria-label="Steps">
            {frames.map((_, n) => <button key={n} type="button" aria-label={`Step ${n + 1} of ${frames.length}`} aria-current={n === i ? "step" : undefined} onClick={() => setI(n)} className="py-2.5"><span className={`block h-1 w-7 rounded-full transition-colors ${n <= i ? "bg-fg" : "bg-line-strong"}`} /></button>)}
          </div>
          <button type="button" onClick={() => setI(0)} className="btn btn-line !py-2 !text-[14px]">Play again</button>
        </div>
      </div>
    </div>
  );
}
