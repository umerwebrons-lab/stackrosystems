"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname().replace(/\/$/, "");
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/" aria-label="Stackro Systems home" onClick={() => setOpen(false)}><Logo height={26} priority /></Link>
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {site.nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
                className="text-[15px] text-muted transition-colors hover:text-fg aria-[current=page]:text-fg">{n.label}</Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/contact" className="btn btn-solid !py-2 !text-[14px] max-sm:hidden">Book a process review</Link>
          <button type="button" className="grid h-9 w-9 place-items-center rounded-lg lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap h-[calc(100dvh-4rem)] border-t border-line bg-bg pb-8 pt-4 lg:hidden">
          <ul>
            {site.nav.map((n) => (
              <li key={n.href} className="border-b border-line"><Link href={n.href} onClick={() => setOpen(false)} className="block py-4 text-xl font-medium tracking-tight">{n.label}</Link></li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-solid mt-8 w-full">Book a process review</Link>
        </nav>
      )}
    </header>
  );
}
