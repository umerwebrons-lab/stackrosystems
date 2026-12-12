"use client";
import { useState } from "react";

function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div role="group" aria-label={label} className="relative aspect-[9/19] w-full max-w-[15.5rem] rounded-[2.6rem] bg-[#0b0d24] p-[7px] shadow-[0_40px_80px_-30px_rgba(9,11,31,.7)] ring-1 ring-white/10">
      <div className="ui relative flex h-full flex-col overflow-hidden !rounded-[2.2rem] !shadow-none">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0b0d24]" aria-hidden />
        <div className="flex justify-between px-6 pb-1 pt-3 text-[10px] font-semibold"><span>9:41</span><span>5G</span></div>
        {children}
      </div>
    </div>
  );
}

const ITEMS = [
  { name: "Oat flat white", price: 4.2, hue: "var(--c1)" },
  { name: "Cardamom bun", price: 3.6, hue: "var(--c4)" },
  { name: "Iced matcha", price: 4.8, hue: "var(--c2)" },
];

const JOBS = [
  { t: "Boiler service", a: "14 Elm Grove", time: "09:30", s: "Done" },
  { t: "Leak inspection", a: "3 Mill Lane", time: "11:00", s: "On the way" },
  { t: "Radiator fit", a: "88 Park Road", time: "14:15", s: "Scheduled" },
];

/** Concept mobile apps: an ordering app (tap + to add) and a field-service job list. */
export function MobileDemo() {
  const [cart, setCart] = useState(1);
  const [stamps, setStamps] = useState(6);
  return (
    <div className="flex h-full w-full items-center justify-center gap-6 md:gap-10">
      <Phone label="Coffee ordering app concept">
        <div className="px-5 pt-3">
          <div className="ui-muted text-[11px]">Good morning, Sara</div>
          <div className="text-lg font-semibold leading-tight">What can we make you?</div>
          <div className="mt-3 rounded-2xl p-3 text-white" style={{ background: "linear-gradient(135deg, var(--c3), var(--c5))" }}>
            <div className="text-[11px] opacity-80">Loyalty card</div>
            <div className="mt-1.5 flex gap-1" aria-label={`${stamps} of 8 stamps`}>
              {Array.from({ length: 8 }, (_, i) => <span key={i} className={`h-3.5 w-3.5 rounded-full ${i < stamps ? "bg-white" : "bg-white/25"}`} />)}
            </div>
            <div className="mt-1.5 text-[11px]">{8 - stamps} more for a free drink</div>
          </div>
        </div>
        <ul className="mt-3 flex-1 space-y-2 px-5">
          {ITEMS.map((it) => (
            <li key={it.name} className="ui-soft flex items-center gap-3 rounded-xl p-2">
              <span className="h-9 w-9 shrink-0 rounded-lg" style={{ background: it.hue, opacity: 0.85 }} aria-hidden />
              <span className="flex-1"><span className="block text-[12px] font-medium">{it.name}</span><span className="ui-muted text-[11px]">£{it.price.toFixed(2)}</span></span>
              <button type="button" onClick={() => { setCart((c) => c + 1); setStamps((s) => Math.min(8, s + 1)); }}
                className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: "var(--c3)" }} aria-label={`Add ${it.name}`}>+</button>
            </li>
          ))}
        </ul>
        <div className="m-4 flex items-center justify-between rounded-2xl bg-[#0b0d24] px-4 py-3 text-[12px] font-semibold text-white">
          <span>View basket</span><span className="rounded-full bg-white/15 px-2 py-0.5 tabular-nums">{cart}</span>
        </div>
      </Phone>

      <div className="hidden sm:block sm:translate-y-10">
        <Phone label="Field service app concept">
          <div className="px-5 pt-3">
            <div className="ui-muted text-[11px]">Thursday, 3 jobs</div>
            <div className="text-lg font-semibold leading-tight">Today&apos;s route</div>
          </div>
          <div className="relative mx-5 mt-3 h-28 overflow-hidden rounded-2xl ui-soft" aria-hidden>
            <svg viewBox="0 0 200 110" className="h-full w-full">
              <path d="M10 90 C 50 80, 60 30, 100 40 S 160 90, 190 20" fill="none" stroke="var(--c1)" strokeWidth="3" strokeDasharray="6 5" />
              {[[10, 90], [100, 40], [190, 20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="6" fill={i === 1 ? "var(--c4)" : "var(--c3)"} stroke="#fff" strokeWidth="2" />)}
            </svg>
          </div>
          <ul className="mt-3 space-y-2 px-5">
            {JOBS.map((j) => (
              <li key={j.t} className="ui-soft rounded-xl p-2.5">
                <div className="flex justify-between text-[12px] font-medium"><span>{j.t}</span><span className="tabular-nums">{j.time}</span></div>
                <div className="ui-muted mt-0.5 flex justify-between text-[11px]"><span>{j.a}</span>
                  <span style={{ color: j.s === "Done" ? "var(--c1)" : j.s === "On the way" ? "var(--c4)" : undefined }}>{j.s}</span>
                </div>
              </li>
            ))}
          </ul>
        </Phone>
      </div>
    </div>
  );
}
