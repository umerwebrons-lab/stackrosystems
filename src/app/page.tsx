import Link from "next/link";
import { Logo } from "@/components/Logo";
import { verticals } from "@/data/services";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-[1.4fr_1fr] md:py-32">
          <div>
            <p className="font-mono text-sm text-cyan">&gt; build intelligent systems_</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Build smarter.<br />Launch faster.<br /><span className="grad-text">Scale further.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-soft">
              Software engineering, business formation and digital marketing under one roof — for founders and businesses who want a single partner from first idea to growth.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/tools" className="rounded-full bg-cyan px-6 py-3 font-semibold text-ink transition hover:bg-white">Configure your package</Link>
              <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/60">Talk to us</Link>
            </div>
          </div>
          <div className="bar-in hidden justify-self-center md:block"><Logo layout="icon" tone="dark" height={300} priority /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="eco">
        <h2 id="eco" className="font-mono text-xs uppercase tracking-widest text-slate-soft">One ecosystem · three pillars</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {verticals.map((v, i) => (
            <Link key={v.id} href={`/${v.id}`} className="group rounded-2xl border border-white/10 bg-ink-2 p-7 transition hover:-translate-y-1 hover:border-white/30">
              <span className="font-mono text-sm" style={{ color: v.accent }}>0{i + 1} — {v.pillar}</span>
              <h3 className="mt-3 text-2xl font-semibold text-white">{v.name}</h3>
              <p className="text-sm text-slate-soft">{v.title}</p>
              <p className="mt-4 text-white/80">{v.blurb}</p>
              <span className="mt-6 inline-block text-sm text-cyan transition group-hover:translate-x-1">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-mist text-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">See it before you talk to us.</h2>
            <p className="mt-4 text-slate">Estimate a software build, compare a US LLC with a UK LTD, or assemble a social media bundle. Send the result to us as a ready-made proposal request.</p>
            <Link href="/tools" className="mt-7 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-indigo-deep">Open the tools</Link>
          </div>
          <div className="flex justify-center"><Logo layout="stacked" tone="light" height={200} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{site.tagline}</h2>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-cyan px-7 py-3 font-semibold text-ink transition hover:bg-white">Request a proposal</Link>
      </section>
    </>
  );
}
