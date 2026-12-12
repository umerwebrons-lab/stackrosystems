import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { Showcase } from "@/components/showcase/Showcase";
import { Photo } from "@/components/Photo";
import { verticals } from "@/data/services";
import { verticalMedia } from "@/data/media";

const layerTone = { build: "var(--build)", launch: "var(--launch)", grow: "var(--grow)" } as const;
// Bar lengths echo the logo: each discipline panel opens with its own bar.
const barWidth = { build: "62%", launch: "26%", grow: "54%" } as const;

const steps = [
  { t: "Map it", d: "A working session on how your business runs today, where it leaks time and money, and what the first release must do." },
  { t: "Shape it", d: "A fixed scope, a price in writing and clickable screens you can react to before any code is written." },
  { t: "Ship it", d: "Fortnightly releases you can use, a company formed on schedule and campaigns live with tracking from day one." },
  { t: "Grow it", d: "Monthly reporting, support and a short list of what to improve next, decided with you." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />

      {/* The three disciplines, stacking like the bars of the mark */}
      <section className="mx-auto max-w-[90rem] px-6 pb-24 pt-28 md:pt-40" aria-labelledby="disciplines">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 id="disciplines" className="h2 max-w-[13ch]">Three teams, one stack.</h2>
          <p className="lede md:justify-self-end">Pick one discipline or all three. When you use more than one, they share a single plan, a single point of contact and a single invoice.</p>
        </div>

        <div className="mt-16 space-y-6 md:mt-24">
          {verticals.map((v, i) => {
            const m = verticalMedia[v.id];
            return (
              <article key={v.id} className="sticky overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_-24px_60px_-40px_rgba(9,11,31,.45)]"
                style={{ top: `calc(88px + ${i * 22}px)` }}>
                <div className="grid gap-10 p-7 md:h-[min(calc(100svh-140px),46rem)] md:grid-cols-[1.1fr_1fr] md:gap-14 md:p-12">
                  <div className="flex flex-col pb-1">
                    <div className="h-4 shrink-0 rounded-full" style={{ width: barWidth[v.id], background: layerTone[v.id] }} aria-hidden />
                    <h3 className="mt-8 text-[clamp(2.4rem,4.4vw,4.2rem)] font-bold leading-[0.92] tracking-[-0.045em]">{v.name}</h3>
                    <p className="mt-3 text-lg text-muted">{v.title}</p>
                    <p className="mt-6 max-w-[34ch] text-xl leading-snug">{v.blurb}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-[15px] text-muted sm:grid-cols-2">
                      {v.services.slice(0, 6).map((s) => (
                        <li key={s} className="flex gap-2.5"><span className="mt-[0.55em] h-1.5 w-3 shrink-0 rounded-full" style={{ background: layerTone[v.id] }} aria-hidden />{s}</li>
                      ))}
                    </ul>
                    <Link href={`/${v.id}`} className="btn btn-ghost mt-auto w-fit max-md:mt-8">Explore {v.name}</Link>
                  </div>
                  <div className="relative min-h-72 overflow-hidden rounded-[1.4rem] md:min-h-0">
                    <Photo name={m.main} alt={m.alt} w={m.w} h={m.h} />
                    <div className="absolute inset-0 mix-blend-multiply" style={{ background: `linear-gradient(160deg, transparent 40%, ${layerTone[v.id]})`, opacity: 0.35 }} aria-hidden />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process: a real sequence, so it is numbered */}
      <section className="border-t border-line" aria-labelledby="process">
        <div className="mx-auto grid max-w-[90rem] gap-14 px-6 py-28 md:grid-cols-[1fr_1.6fr] md:py-36">
          <div>
            <h2 id="process" className="h2 max-w-[11ch]">How a project runs.</h2>
            <p className="lede mt-6">Four stages, the same for a CRM, a UK company or a Meta campaign. You always know which one you are in.</p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {steps.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[3.5rem_1fr] gap-4 py-8 md:grid-cols-[5rem_12rem_1fr] md:items-baseline">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-semibold tracking-tight">{s.t}</h3>
                <p className="col-start-2 leading-relaxed text-muted md:col-start-3">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Planner */}
      <section className="mx-auto max-w-[90rem] px-6 pb-28 md:pb-36">
        <div className="relative overflow-hidden rounded-[2rem] bg-fg text-bg">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 md:block">
            <Photo name="team-whiteboard" alt="A team planning a project at a whiteboard" w={1800} h={1200} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, var(--fg), transparent 45%)" }} aria-hidden />
          </div>
          <div className="relative max-w-xl p-8 md:p-16">
            <h2 className="h2">Price it before you call.</h2>
            <p className="mt-6 text-lg leading-relaxed opacity-75">Estimate a software build, compare a US LLC with a UK LTD, or put together a monthly social media bundle. Send the result to us and it becomes your brief.</p>
            <Link href="/tools" className="btn mt-10 bg-bg text-fg hover:opacity-90">Open the planners</Link>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[90rem] px-6 py-28 md:py-40">
          <p className="prompt">&gt; ready when you are</p>
          <h2 className="display mt-6 max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)]">Tell us what you’re building.</h2>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn btn-solid">Start a project</Link>
            <Link href="/tools" className="btn btn-ghost">Try a planner first</Link>
          </div>
        </div>
      </section>
    </>
  );
}
