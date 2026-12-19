import Link from "next/link";
import { LiveSystem } from "@/components/system/LiveSystem";
import { LayerStack } from "@/components/system/LayerStack";
import { FailureLab } from "@/components/system/FailureLab";
import { Departments } from "@/components/system/Departments";
import { SavingsCalculator } from "@/components/tools/SavingsCalculator";
import { Products } from "@/components/showcase/Products";
import { Photo } from "@/components/Photo";
import { getVertical } from "@/data/services";
import { verticalMedia } from "@/data/media";

const steps = [
  { t: "Review", d: "We sit with the people who do the work and map each step, exception and workaround.", out: "You get a process map and a ranked list of what to automate first." },
  { t: "Design", d: "We draw the system: what it connects to, what it decides, and where a person stays in charge.", out: "You get clickable screens, a fixed scope and a written price." },
  { t: "Build", d: "We build in short releases and run the new system beside the old process until the results match.", out: "You get a working release to use and comment on every two weeks." },
  { t: "Run", d: "We watch the logs, fix what breaks and extend the system as your rules change.", out: "You get a monthly report of what ran, what failed and what it saved." },
];

const questions = [
  { q: "Do we have to replace the tools we use now?", a: "Usually not. We start by connecting what you already have. We suggest replacing a tool only when it can’t be connected, or when it costs more to keep than to rebuild." },
  { q: "What happens when the AI gets something wrong?", a: "We set the limits with you first. Anything outside them, or anything the model is unsure about, goes to a named person. Every step is logged, so a mistake can be found, corrected and prevented." },
  { q: "Who owns the system?", a: "You do: the code, the designs and the accounts it runs on. We document it so another competent team could take over." },
  { q: "Is our process too small for this?", a: "One weekly task that takes a few hours is a good place to start. If the sums don’t work, we’ll tell you in the review." },
];

export default function Home() {
  const others = [getVertical("launch"), getVertical("grow")];
  return (
    <>
      <section className="wrap pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h1 className="t1 max-w-[15ch]">We automate the work that slows your business down</h1>
          <div>
            <p className="lede">Stackro finds where your team loses time, then designs and builds the system that fixes it. Software does the routine. People make the decisions.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-solid">Book a process review</Link>
              <a href="#cost" className="btn btn-line">Work out what it costs you</a>
            </div>
          </div>
        </div>
        <div className="mt-12"><LiveSystem /></div>
      </section>

      <section className="wrap pb-[clamp(5rem,10vw,8.5rem)]" aria-labelledby="departments">
        <div className="mb-12 grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 id="departments" className="t2 max-w-[18ch]">Six places where teams lose time</h2>
          <p className="lede">If a task follows rules, a system can do it. These are the ones we would look at first.</p>
        </div>
        <Departments />
      </section>

      <section className="border-y border-line bg-subtle" aria-labelledby="layers"><LayerStack /></section>

      <section className="border-b border-line" aria-labelledby="failure">
        <div className="wrap section">
          <div className="mb-12 grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <h2 id="failure" className="t2 max-w-[18ch]">Designed for the day something breaks</h2>
            <p className="lede">Automation is easy when everything works. Pick a problem and see how a well-designed system handles it. This is a simulation.</p>
          </div>
          <FailureLab />
        </div>
      </section>

      <section id="cost" className="wrap section scroll-mt-10" aria-labelledby="cost-h">
        <h2 id="cost-h" className="t2 max-w-[20ch]">What does one manual process cost you?</h2>
        <p className="lede mb-12 mt-5">Pick a task your team repeats every week and put in your own numbers.</p>
        <SavingsCalculator />
      </section>

      <section className="border-t border-line" aria-labelledby="products">
        <div className="wrap section">
          <h2 id="products" className="t2 max-w-[20ch]">The software your system runs on</h2>
          <p className="lede mb-10 mt-5">When no existing tool fits, we design and build one: CRMs, web applications, mobile apps and point of sale. Try these.</p>
          <Products />
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="process">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 id="process" className="t2 max-w-[14ch]">From first call to running system</h2>
            <div className="mt-10 aspect-[4/3] overflow-hidden rounded-xl"><Photo name="team-whiteboard" alt="A team mapping a process on a whiteboard" w={1800} h={1200} /></div>
          </div>
          <ol className="border-b border-line">
            {steps.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2rem_1fr] gap-x-4 border-t border-line py-7 md:grid-cols-[2rem_7rem_1fr]">
                <span className="t3 text-muted tabular-nums">{i + 1}</span><h3 className="t3">{s.t}</h3>
                <div className="col-start-2 max-md:mt-2 md:col-start-3"><p className="text-muted">{s.d}</p><p className="mt-2.5 font-medium">{s.out}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-subtle" aria-labelledby="more">
        <div className="wrap section">
          <h2 id="more" className="t2 max-w-[22ch]">We also set companies up and market them</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {others.map((v) => (
              <article key={v.id}>
                <div className="aspect-[16/10] overflow-hidden rounded-xl"><Photo name={verticalMedia[v.id].name} alt={verticalMedia[v.id].alt} w={1600} h={1067} /></div>
                <h3 className="t3 mt-6">{v.title}</h3>
                <p className="mt-2 max-w-[52ch] text-muted">{v.blurb}</p>
                <Link href={`/${v.id}`} className="mt-4 inline-block font-medium underline decoration-line-strong underline-offset-4 hover:decoration-accent">See {v.title.toLowerCase()}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="questions">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 id="questions" className="t2 max-w-[12ch]">Questions we expect</h2>
          <div className="border-b border-line">
            {questions.map((x) => (
              <details key={x.q} className="group border-t border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">{x.q}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="shrink-0 text-muted transition-transform group-open:rotate-45" aria-hidden><path d="M12 5v14M5 12h14" /></svg></summary>
                <p className="max-w-[64ch] pb-6 text-muted">{x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section">
          <h2 className="t1 max-w-[17ch]">Show us the task your team dreads</h2>
          <p className="lede mt-6">Describe it in a few lines. We’ll tell you whether it can be automated, and what we would do first.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-solid">Book a process review</Link>
            <Link href="/tools" className="btn btn-line">Design your system first</Link>
          </div>
        </div>
      </section>
    </>
  );
}
