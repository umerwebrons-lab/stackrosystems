import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1 className="t1 max-w-[14ch]">This page isn’t here</h1>
      <p className="lede mt-6">The link may be old or mistyped. These are the main places to go.</p>
      <ul className="mt-10 max-w-xl border-b border-line">
        {[{ href: "/", label: "Home" }, ...site.nav].map((n) => <li key={n.href} className="border-t border-line"><Link href={n.href} className="t3 block py-4 hover:text-accent">{n.label}</Link></li>)}
      </ul>
    </div>
  );
}
