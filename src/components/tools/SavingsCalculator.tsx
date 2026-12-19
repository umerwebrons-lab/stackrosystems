"use client";
import Link from "next/link";
import { useState } from "react";
import { fmt } from "@/data/pricing";

const WEEKS = 46; // working weeks in a year after leave

interface SliderProps { label: string; value: number; set: (n: number) => void; min: number; max: number; step?: number; show: string }
function Slider({ label, value, set, min, max, step = 1, show }: SliderProps) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-6"><span>{label}</span><span className="text-lg font-medium tabular-nums">{show}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full cursor-pointer accent-[var(--accent)]" />
    </label>
  );
}

/** Multiplies the visitor's own numbers. No benchmark or promised saving is implied. */
export function SavingsCalculator() {
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(28);
  const [share, setShare] = useState(60);
  const now = people * hours * WEEKS;
  const routine = Math.round((now * share) / 100);
  const n = (x: number) => x.toLocaleString("en-US");
  const summary = `Process to review: ${people} people, ${hours} hours each per week, ${fmt(rate)} per hour, ${share}% of it routine. That is ${n(now)} hours and ${fmt(now * rate)} a year today.\n\nThe process is: `;

  return (
    <div className="window grid !shadow-none lg:grid-cols-2">
      <div className="space-y-8 p-6 md:p-10">
        <Slider label="People who do this task" value={people} set={setPeople} min={1} max={40} show={String(people)} />
        <Slider label="Hours each, per week" value={hours} set={setHours} min={1} max={30} show={String(hours)} />
        <Slider label="Cost per hour, including overheads" value={rate} set={setRate} min={10} max={150} show={fmt(rate)} />
        <Slider label="Share that follows the same steps every time" value={share} set={setShare} min={10} max={95} step={5} show={`${share}%`} />
      </div>
      <div className="flex flex-col border-line bg-subtle p-6 max-lg:border-t md:p-10 lg:border-l" aria-live="polite">
        <p className="text-muted">Routine work in this process, per year</p>
        <p className="mt-2 text-[clamp(2.6rem,5vw,4rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">{n(routine)} hours</p>
        <p className="mt-3 text-xl tabular-nums">{fmt(routine * rate)} of paid time</p>
        <div className="mt-8" role="img" aria-label={`${share}% routine, ${100 - share}% needs a person`}>
          <div className="flex h-3 gap-0.5 overflow-hidden rounded"><span className="bg-accent" style={{ width: `${share}%` }} /><span className="flex-1 bg-line-strong" /></div>
          <div className="mt-2 flex justify-between gap-4 text-[13px] text-muted"><span>Routine, a system can do it</span><span>Needs a person</span></div>
        </div>
        <p className="mt-8 max-w-[52ch] text-[13px] text-muted lg:mt-auto lg:pt-8">Your numbers multiplied over {WEEKS} working weeks. It is the size of the problem, not a promised saving. We confirm what can be automated after reviewing the process.</p>
        <Link href={{ pathname: "/contact", query: { interest: "automation", summary } }} className="btn btn-solid mt-5 w-fit">Review this process with us</Link>
      </div>
    </div>
  );
}
