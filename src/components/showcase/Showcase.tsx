"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CrmDemo } from "./CrmDemo";
import { AnalyticsDemo } from "./AnalyticsDemo";
import { MobileDemo } from "./MobileDemo";
import { PosDemo } from "./PosDemo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const panels = [
  { kind: "CRM", title: "A pipeline your sales team will actually keep up to date.", body: "Deals, contacts, tasks and automations shaped around how you sell. Click a deal to move it on.", tone: "var(--c3)", wide: true, el: <CrmDemo /> },
  { kind: "Web application", title: "Subscription software with the numbers in plain sight.", body: "Multi-tenant SaaS with billing, roles and reporting. Change the range and hover the chart.", tone: "var(--c1)", wide: true, el: <AnalyticsDemo /> },
  { kind: "Mobile apps", title: "iOS and Android apps people open twice a day.", body: "Ordering, loyalty and field-service apps from one codebase. Add something to the basket.", tone: "var(--c5)", wide: false, el: <MobileDemo /> },
  { kind: "Point of sale", title: "A till that keeps up with a Friday night rush.", body: "Retail and restaurant POS with menus, tickets and payments. Tap items to build the order.", tone: "var(--c4)", wide: true, el: <PosDemo /> },
];

export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Horizontal pinned scroll on larger screens; native swipe on phones and for reduced motion.
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      gsap.to(t, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: 0.6, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
      });
      gsap.utils.toArray<HTMLElement>(".panel-progress").forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true } });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="work" className="relative overflow-hidden bg-bg-2 py-20 min-[900px]:flex min-[900px]:h-[100svh] min-[900px]:flex-col min-[900px]:py-0" aria-labelledby="work-title">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-5 px-6 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-10 min-[900px]:pt-[calc(72px+5vh)]">
        <h2 id="work-title" className="h2 max-w-[14ch] min-[900px]:!text-[clamp(2.4rem,4.2vw,4rem)]">Software we design and build.</h2>
        <div className="min-[900px]:flex min-[900px]:items-end min-[900px]:gap-10">
          <p className="lede">Working interface studies made in-house, not client work. Every one responds to clicks.</p>
        <div className="mb-3 hidden h-px w-40 shrink-0 bg-line min-[900px]:block" aria-hidden><div className="panel-progress h-px origin-left bg-fg" /></div>
        </div>
      </div>

      <div ref={track} className="mt-12 flex flex-col gap-16 px-6 min-[900px]:my-auto min-[900px]:w-max min-[900px]:flex-row min-[900px]:gap-10 min-[900px]:pl-[max(1.5rem,calc((100vw-90rem)/2+1.5rem))] min-[900px]:pr-[10vw]">
        {panels.map((p) => (
          <article key={p.kind} className="flex w-full shrink-0 flex-col gap-6 min-[900px]:w-[min(78vw,72rem)] min-[900px]:flex-row min-[900px]:items-stretch min-[900px]:gap-10">
            <div className="flex flex-col justify-end min-[900px]:w-[17rem] min-[900px]:shrink-0">
              <div className="mb-4 h-[6px] w-14 rounded-full" style={{ background: p.tone }} aria-hidden />
              <p className="eyebrow">{p.kind}</p>
              <h3 className="mt-2 text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
            <div className="no-scrollbar -mx-6 overflow-x-auto px-6 min-[900px]:mx-0 min-[900px]:min-w-0 min-[900px]:flex-1 min-[900px]:overflow-visible min-[900px]:px-0" data-lenis-prevent>
              <div className={`h-[30rem] min-[900px]:h-[min(calc(100svh-17rem),36rem)] ${p.wide ? "min-w-[44rem] min-[900px]:min-w-0" : ""}`}>{p.el}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
