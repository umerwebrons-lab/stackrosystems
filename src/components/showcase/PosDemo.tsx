"use client";
import { useState } from "react";

const MENU = {
  Mains: [["Smash burger", 14], ["Chicken shawarma", 13], ["Mushroom risotto", 16], ["Fish tacos", 15], ["Steak frites", 24], ["Halloumi bowl", 12]],
  Drinks: [["Flat white", 4], ["Iced latte", 5], ["Fresh lemonade", 4], ["Sparkling water", 3], ["Mango lassi", 5], ["Cold brew", 5]],
  Sides: [["Fries", 5], ["Side salad", 6], ["Garlic bread", 5], ["Onion rings", 6], ["Coleslaw", 4], ["Sweet potato fries", 6]],
} as const;
type Cat = keyof typeof MENU;

/** Concept restaurant POS: tap items to build a ticket. */
export function PosDemo() {
  const [cat, setCat] = useState<Cat>("Mains");
  const [ticket, setTicket] = useState<Record<string, { qty: number; price: number }>>({ "Smash burger": { qty: 2, price: 14 }, "Flat white": { qty: 1, price: 4 } });
  const add = (name: string, price: number) => setTicket((t) => ({ ...t, [name]: { qty: (t[name]?.qty ?? 0) + 1, price } }));
  const remove = (name: string) => setTicket((t) => {
    const n = { ...t };
    if (n[name].qty > 1) n[name] = { ...n[name], qty: n[name].qty - 1 }; else delete n[name];
    return n;
  });
  const sub = Object.values(ticket).reduce((a, i) => a + i.qty * i.price, 0);
  const tax = sub * 0.08;

  return (
    <div className="ui grid h-full w-full grid-cols-[1fr_15rem]">
      <div className="flex min-w-0 flex-col p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="font-semibold">Table 12 · 3 guests</div>
          <div className="ui-muted text-[12px]">Olive &amp; Ash Kitchen</div>
        </div>
        <div className="mb-3 flex gap-1.5" role="tablist" aria-label="Menu category">
          {(Object.keys(MENU) as Cat[]).map((c) => (
            <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)}
              className={`rounded-lg px-3.5 py-1.5 text-[12px] font-medium transition ${c === cat ? "text-white" : "ui-soft"}`}
              style={c === cat ? { background: "var(--c4)" } : undefined}>{c}</button>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2">
          {MENU[cat].map(([name, price]) => (
            <button key={name} type="button" onClick={() => add(name, price)} className="ui-soft flex flex-col justify-between rounded-xl p-3 text-left transition active:scale-95">
              <span className="text-[12px] font-medium leading-tight">{name}</span>
              <span className="ui-muted text-[12px] tabular-nums">${price}.00</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ui-line flex flex-col border-l p-4">
        <div className="mb-2 font-semibold">Order #2048</div>
        <ul className="flex-1 space-y-1.5 overflow-auto" aria-live="polite">
          {Object.entries(ticket).map(([n, i]) => (
            <li key={n} className="flex items-center justify-between gap-2 text-[12px]">
              <button type="button" onClick={() => remove(n)} className="ui-soft grid h-5 w-5 shrink-0 place-items-center rounded" aria-label={`Remove one ${n}`}>−</button>
              <span className="flex-1 truncate">{i.qty} × {n}</span>
              <span className="tabular-nums">${(i.qty * i.price).toFixed(2)}</span>
            </li>
          ))}
          {!Object.keys(ticket).length && <li className="ui-muted text-[12px]">Tap an item to start the order.</li>}
        </ul>
        <div className="ui-line mt-3 space-y-1 border-t pt-3 text-[12px] tabular-nums">
          <div className="ui-muted flex justify-between"><span>Subtotal</span><span>${sub.toFixed(2)}</span></div>
          <div className="ui-muted flex justify-between"><span>Tax 8%</span><span>${tax.toFixed(2)}</span></div>
          <div className="flex justify-between text-[15px] font-semibold"><span>Total</span><span>${(sub + tax).toFixed(2)}</span></div>
        </div>
        <button type="button" className="mt-3 rounded-xl py-2.5 text-[13px] font-semibold text-white" style={{ background: "var(--c3)" }}>Charge ${(sub + tax).toFixed(2)}</button>
      </div>
    </div>
  );
}
