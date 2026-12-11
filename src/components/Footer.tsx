import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { verticals } from "@/data/services";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo tagline tone="dark" height={52} />
          <p className="mt-4 max-w-sm text-sm text-slate-soft">{site.description}</p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-slate-soft">Ecosystem</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {verticals.map((v) => (
              <li key={v.id}><Link className="hover:text-cyan" href={`/${v.id}`}>{v.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-slate-soft">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-cyan" href="/tools">Interactive tools</Link></li>
            <li><Link className="hover:text-cyan" href="/contact">Request a proposal</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center font-mono text-xs text-slate-soft">
        © Stackro Systems. Business formation services are administrative assistance, not legal or tax advice.
      </div>
    </footer>
  );
}
