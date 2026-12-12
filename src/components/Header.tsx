"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[90rem] items-center justify-between px-6">
        <Link href="/" aria-label="Stackro Systems home" onClick={() => setOpen(false)}>
          <Logo height={30} priority />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="link-line text-[15px] text-fg/80 transition hover:text-fg">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/contact" className="hidden rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-accent md:inline-block">Start a project</Link>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-bg px-6 pb-8 pt-6 md:hidden">
          <ul className="divide-y divide-line">
            {[...site.nav, { href: "/contact", label: "Start a project" }].map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="display block py-4 text-3xl">{n.label}</Link></li>
            ))}
          </ul>
          <div className="mt-8"><Logo layout="stacked" height={84} /></div>
        </nav>
      )}
    </header>
  );
}
