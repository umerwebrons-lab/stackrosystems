import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo tagline height={48} />
          <p className="mt-6 max-w-sm text-[15px] text-muted">{site.description}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="font-medium">Services</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-muted">
            {site.nav.slice(0, 3).map((n) => <li key={n.href}><Link className="hover:text-fg" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Get started">
          <h2 className="font-medium">Get started</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-muted">
            <li><Link className="hover:text-fg" href="/tools">Planners</Link></li>
            <li><Link className="hover:text-fg" href="/contact">Book a process review</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap"><p className="border-t border-line py-6 text-[13px] text-muted">© Stackro Systems. Company formation services are administrative assistance, not legal or tax advice.</p></div>
    </footer>
  );
}
