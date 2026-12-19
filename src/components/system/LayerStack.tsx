"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { layerArt } from "./layerArt";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Five layers, in the order and colours of the five bars in the Stackro mark. */
const layers = [
  { name: "Interfaces", d: "What your team and customers use: dashboards, portals, mobile apps, point of sale. Designed for the job, so nobody needs a manual." },
  { name: "Automation", d: "The steps that used to live in someone’s head, run in order, on time, every time. Each run is logged, so you can see what happened and why." },
  { name: "Intelligence", d: "AI reads documents, sorts messages and drafts replies. When it isn’t confident it stops and asks a person instead of guessing." },
  { name: "Data", d: "One record of each customer, order and invoice. Everything above reads from the same place, so reports agree with reality." },
  { name: "Connections", d: "The tools you already pay for, joined through their APIs: email, accounting, payments, calendars, shops." },
];
const restZ = (i: number) => (2 - i) * 92;

/** The page's one scroll moment: a system comes apart into its layers as you read down them. */
export function LayerStack() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const planes = gsap.utils.toArray<HTMLElement>(".plane", root.current);
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top 64px", end: "bottom bottom", scrub: 0.6,
          onUpdate: (t) => setActive(t.progress < 0.14 ? null : Math.min(4, Math.floor((t.progress - 0.14) / 0.172))),
        },
      })
        .fromTo(planes, { z: (i: number) => (2 - i) * 10 }, { z: (i: number) => restZ(i), duration: 0.16, ease: "power2.inOut" }, 0)
        .fromTo(".scene", { rotateX: 48, rotateZ: -28 }, { rotateX: 60, rotateZ: -42, duration: 1 }, 0);
      return () => setActive(null);
    });
  }, { scope: root });

  return (
    <div ref={root} className="lg:motion-safe:h-[400vh]">
      <div className="lg:motion-safe:sticky lg:motion-safe:top-16 lg:motion-safe:h-[calc(100svh-4rem)] lg:motion-safe:overflow-hidden">
        <div className="wrap grid h-full items-center gap-x-12 py-20 lg:grid-cols-[1fr_1.25fr] lg:py-8">
          <div>
            <h2 id="layers" className="t2 max-w-[16ch]">Every system we build has five layers</h2>
            <ol className="mt-10 max-w-[30rem]">
              {layers.map((l, i) => (
                <li key={l.name} className="border-t border-line py-3.5">
                  <h3 className={`flex items-center gap-3 text-lg font-medium transition-colors ${active === null || active === i ? "" : "text-muted"}`}>
                    <span className="h-2 w-6 rounded-full" style={{ background: `var(--c${i + 1})` }} aria-hidden />{l.name}
                  </h3>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${active === i ? "grid-rows-[1fr]" : "lg:motion-safe:grid-rows-[0fr] lg:motion-safe:opacity-0"}`}>
                    <p className="overflow-hidden text-muted"><span className="block pl-9 pt-1.5">{l.d}</span></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative h-[21rem] max-lg:order-first max-lg:mb-6 sm:h-[32rem] lg:h-[min(46rem,82svh)]" style={{ perspective: "2200px" }} aria-hidden>
            <div className="absolute left-1/2 top-1/2 scale-[.46] sm:scale-[.78] lg:scale-[.86] xl:scale-100" style={{ transformStyle: "preserve-3d" }}>
              <div className="scene absolute h-[320px] w-[500px]" style={{ left: -250, top: -160, transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-40deg)" }}>
                {layers.map((l, i) => (
                  <div key={l.name} className="plane absolute inset-0 rounded-xl border-2 bg-surface transition-[opacity,border-color] duration-300"
                    style={{ transform: `translateZ(${restZ(i)}px)`, borderColor: active === i ? `var(--c${i + 1})` : "var(--line-strong)", opacity: active !== null && i < active ? 0.08 : 1, boxShadow: "-14px 14px 30px -12px rgba(13,15,22,.22)" }}>
                    <svg viewBox="0 0 500 320" className={`h-full w-full transition-opacity duration-300 ${active === null || active === i ? "" : "opacity-30"}`} fontFamily="var(--font-sans)">{layerArt[i]}</svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
