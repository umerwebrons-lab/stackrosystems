import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { verticals } from "@/data/services";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo tagline height={56} />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">{site.description}</p>
        </div>
        <div>
          <h2 className="eyebrow">Ecosystem</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {verticals.map((v) => (<li key={v.id}><Link className="link-line" href={`/${v.id}`}>{v.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Company</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            <li><Link className="link-line" href="/tools">Planning tools</Link></li>
            <li><Link className="link-line" href="/contact">Start a project</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[90rem] px-6 py-6 text-xs text-muted">© Stackro Systems. Business formation services are administrative assistance and are not legal or tax advice.</p>
      </div>
    </footer>
  );
}
