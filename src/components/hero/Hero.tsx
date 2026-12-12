"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BARS, heroState } from "./state";
import { useTheme } from "@/lib/useTheme";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const theme = useTheme();
  const [active, setActive] = useState(true);

  // Stop rendering the WebGL scene when the hero is off screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-line", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.15 });
      gsap.from(".hero-after", { opacity: 0, y: 16, duration: 0.9, ease: "power3.out", delay: 0.6 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      tl.to(heroState, { p: 1, ease: "none", duration: 1 }, 0)
        .to(".hero-stage-1", { opacity: 0, y: -80, ease: "power2.in", duration: 0.25 }, 0.12)
        .fromTo(".hero-stage-2", { opacity: 0, y: 80 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.25 }, 0.55)
        .to(".hero-hint", { opacity: 0, duration: 0.1 }, 0);
      return () => { heroState.p = 0; };
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative h-[100svh] motion-safe:h-[320vh]" aria-label="Introduction">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Soft colour field behind the mark */}
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 55% at 72% 50%, var(--glow), transparent 70%)" }} />
        <div className="absolute inset-0" aria-hidden><HeroScene theme={theme} active={active} /></div>

        <div className="relative mx-auto flex h-full max-w-[90rem] items-end px-6 pb-[7vh] md:items-center md:pb-0">
          <div className="hero-stage-1 max-w-[46rem] md:max-w-[52%]">
            <p className="prompt hero-after mb-7">&gt; build intelligent systems</p>
            <h1 className="display text-[clamp(3.4rem,8vw,8.4rem)]">
              <span className="block overflow-hidden pb-[0.06em]"><span className="hero-line block">Build smarter.</span></span>
              <span className="block overflow-hidden pb-[0.06em]"><span className="hero-line block">Launch faster.</span></span>
              <span className="block overflow-hidden pb-[0.06em]"><span className="hero-line block">Scale further.</span></span>
            </h1>
            <div className="hero-after mt-10 flex max-w-[34rem] flex-col gap-8">
              <p className="lede">Software, company formation and marketing from one team. We build the product, set up the business behind it and bring it customers.</p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-solid">Start a project</Link>
                <a href="#work" className="btn btn-ghost">See the work</a>
              </div>
            </div>
          </div>

          <div className="hero-stage-2 pointer-events-none absolute inset-x-6 bottom-[6vh] max-w-[36rem] opacity-0 md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2">
            <h2 className="h2 !text-[clamp(2.2rem,4.4vw,4.2rem)]">Every layer of your business, built by one team.</h2>
            <p className="lede mt-6 max-md:hidden">Most companies hire a developer, a formation agent and a marketing agency, then spend months making them talk. We are all three, so every layer fits the one above it.</p>
            <ul className="mt-6 space-y-2.5 md:mt-8 md:space-y-3" aria-label="The layers we build">
              {BARS.map((b) => (
                <li key={b.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-4">
                  <span className="h-2.5 rounded-full" style={{ width: `${(b.w / 690) * 100}%`, background: theme === "dark" ? b.dark : b.light }} aria-hidden />
                  <span className="text-[15px]"><span className="font-semibold">{b.label}</span><span className="text-muted">, {b.sub}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="hero-hint absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-sm text-muted motion-safe:block">Scroll to assemble the stack</p>
      </div>
    </section>
  );
}
