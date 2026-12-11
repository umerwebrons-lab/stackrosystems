"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="Stackro Systems home" onClick={() => setOpen(false)}>
          <Logo tone="dark" height={30} priority />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-slate-soft transition hover:text-white">{n.label}</Link>
          ))}
          <Link href="/contact" className="rounded-full bg-cyan px-4 py-2 text-sm font-semibold text-ink transition hover:bg-white">Get a proposal</Link>
        </nav>
        <button className="md:hidden rounded p-2 text-white" aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-white" /><span className="mt-1.5 block h-0.5 w-4 bg-white" /><span className="mt-1.5 block h-0.5 w-5 bg-white" />
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 bg-ink px-5 py-6 md:hidden">
          <div className="mb-6"><Logo layout="stacked" tone="dark" height={90} /></div>
          <ul className="space-y-4">
            {[...site.nav, { href: "/contact", label: "Get a proposal" }].map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="block text-lg text-white">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
