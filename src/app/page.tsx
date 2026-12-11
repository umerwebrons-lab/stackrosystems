import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { verticals } from "@/data/services";
import { verticalMedia } from "@/data/media";

const steps = [
  { n: "01", t: "Discover", d: "We learn how your business earns, where it loses time, and what success looks like." },
  { n: "02", t: "Design", d: "A clear scope, a fixed plan and an interface you can react to before we build." },
  { n: "03", t: "Deliver", d: "Software shipped, company formed, campaigns live, with regular checkpoints along the way." },
  { n: "04", t: "Grow", d: "Reporting, support and iteration so what we launch keeps getting better." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <h1 className="display text-[clamp(3rem,8.2vw,7.5rem)] leading-[0.95] md:col-span-8">
            Build smarter.<br />Launch faster.<br /><em className="text-accent">Scale further.</em>
          </h1>
          <div className="md:col-span-4 md:pb-3">
            <p className="text-lg leading-relaxed text-muted">
              Software engineering, company formation and digital marketing from one team, so the people who build your product also help you launch it and grow it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact" className="rounded-full bg-fg px-7 py-3.5 text-[15px] font-medium text-bg transition hover:bg-accent">Start a project</Link>
              <Link href="/tools" className="link-line pb-0.5 text-[15px] font-medium">Try the planning tools</Link>
            </div>
          </div>
        </div>
        <div className="img-zoom relative mt-14 aspect-[16/8] w-full overflow-hidden rounded-2xl md:mt-20 md:aspect-[21/9]">
          <Photo name="hero-coding" alt="An engineer typing code on a keyboard in a dim workspace" w={2000} h={1333} priority className="object-[50%_40%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" aria-hidden />
          <p className="absolute bottom-5 left-6 max-w-xs text-sm text-white/90">Custom software, formation and marketing. One accountable partner.</p>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:py-40" aria-labelledby="pillars">
        <Reveal className="grid gap-6 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">What we do</p>
          <h2 id="pillars" className="display text-4xl leading-tight md:col-span-8 md:text-6xl">Three disciplines, <em>one ecosystem.</em></h2>
        </Reveal>

        <div className="mt-20 space-y-28 md:mt-28 md:space-y-40">
          {verticals.map((v, i) => {
            const m = verticalMedia[v.id];
            return (
              <article key={v.id} className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
                <Reveal className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                  <Link href={`/${v.id}`} className="img-zoom block aspect-[4/3] overflow-hidden rounded-2xl" aria-label={`Explore ${v.name}`}>
                    <Photo name={m.main} alt={m.alt} w={m.w} h={m.h} />
                  </Link>
                </Reveal>
                <Reveal delay={120} className="md:col-span-5">
                  <p className="eyebrow">{String(i + 1).padStart(2, "0")} · {v.pillar}</p>
                  <h3 className="display mt-4 text-4xl leading-tight md:text-5xl">{v.name}</h3>
                  <p className="mt-1 text-muted">{v.title}</p>
                  <p className="mt-6 text-lg leading-relaxed">{v.blurb}</p>
                  <ul className="mt-8 divide-y divide-line border-y border-line text-[15px]">
                    {v.services.slice(0, 5).map((s) => (<li key={s} className="py-3">{s}</li>))}
                  </ul>
                  <Link href={`/${v.id}`} className="link-line mt-8 inline-block pb-0.5 font-medium">Explore {v.name} →</Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Reveal><p className="eyebrow">How we work</p>
            <h2 className="display mt-4 max-w-2xl text-4xl leading-tight md:text-6xl">A clear path from idea to <em>traction.</em></h2></Reveal>
          <ol className="mt-16 grid gap-10 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <li className="border-t border-fg pt-5">
                  <span className="display text-3xl text-accent">{s.n}</span>
                  <h3 className="mt-6 text-xl font-semibold">{s.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Tools band */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <div className="grid overflow-hidden rounded-3xl bg-inverse-bg text-inverse-fg md:grid-cols-2">
          <div className="img-zoom min-h-72"><Photo name="team-whiteboard" alt="A team planning a project at a whiteboard in a bright studio" w={1800} h={1200} /></div>
          <div className="flex flex-col justify-center p-10 md:p-16">
            <p className="eyebrow !text-inverse-fg/60">Planning tools</p>
            <h2 className="display mt-4 text-4xl leading-tight md:text-5xl">See the shape of your project before you call us.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-inverse-fg/70">Estimate a software build, compare a US LLC with a UK LTD, or assemble a social media bundle. Send the result to us as a ready-made brief.</p>
            <Link href="/tools" className="mt-9 w-fit rounded-full bg-inverse-fg px-7 py-3.5 text-[15px] font-medium text-inverse-bg transition hover:opacity-85">Open the tools</Link>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-line">
        <Reveal className="mx-auto max-w-4xl px-6 py-28 text-center md:py-40">
          <h2 className="display text-5xl leading-[1.02] md:text-8xl">Let&apos;s build what&apos;s <em className="text-accent">next.</em></h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-muted">Tell us where you are and where you want to be. We&apos;ll come back with a plan.</p>
          <Link href="/contact" className="mt-10 inline-block rounded-full bg-fg px-8 py-4 font-medium text-bg transition hover:bg-accent">Request a proposal</Link>
        </Reveal>
      </section>
    </>
  );
}
