import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getVertical, verticals, type VerticalId } from "@/data/services";
import { verticalMedia } from "@/data/media";
import { Photo } from "@/components/Photo";
import { BuildEstimator, FormationCompare, GrowBundle } from "@/components/tools/Tools";
import { Products } from "@/components/showcase/Products";
import { SystemDesigner } from "@/components/tools/SystemDesigner";

export const generateStaticParams = () => verticals.map((v) => ({ vertical: v.id }));

export async function generateMetadata({ params }: PageProps<"/[vertical]">): Promise<Metadata> {
  const { vertical } = await params;
  const v = verticals.find((x) => x.id === vertical);
  return v ? { title: v.title, description: v.blurb, alternates: { canonical: `/${v.id}` } } : {};
}

const copy = {
  build: { h1: "Software that does the work, not just records it", cta: "Book a process review", interest: "automation", plan: "Estimate a build",
    promise: "You own the code, the designs and the accounts. We document what we build so another competent team could take over." },
  launch: { h1: "Form your US or UK company without the guesswork", cta: "Ask about formation", interest: "launch", plan: "Compare a US LLC with a UK LTD",
    promise: "Before you pay, we tell you what we can file, what needs your input and what we can’t do." },
  grow: { h1: "Marketing measured in enquiries, not likes", cta: "Plan a campaign", interest: "grow", plan: "Put together a monthly bundle",
    promise: "Reports show leads and cost per lead. When something isn’t working, the report says so." },
} as const;

export default async function VerticalPage({ params }: PageProps<"/[vertical]">) {
  const { vertical } = await params;
  if (!verticals.some((v) => v.id === vertical)) notFound();
  const v = getVertical(vertical as VerticalId);
  const c = copy[v.id];
  const m = verticalMedia[v.id];
  const Tool = { build: BuildEstimator, launch: FormationCompare, grow: GrowBundle }[v.id];

  return (
    <>
      <section className="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h1 className="t1 max-w-[15ch]">{c.h1}</h1>
          <p className="lede mt-6">{v.blurb}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={{ pathname: "/contact", query: { interest: c.interest } }} className="btn btn-solid">{c.cta}</Link>
            <a href="#planner" className="btn btn-line">{c.plan}</a>
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-xl"><Photo name={m.hero} alt={m.heroAlt} w={1600} h={1067} priority /></div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div><h2 className="t2">What {v.name} does</h2><p className="lede mt-5">{c.promise}</p></div>
          <ul className="grid content-start gap-x-10 sm:grid-cols-2">
            {v.services.map((s) => <li key={s} className="border-t border-line py-4 text-[17px]">{s}</li>)}
          </ul>
        </div>
      </section>

      {v.id === "build" && (
        <>
          <section className="border-t border-line"><div className="wrap section"><h2 className="t2">Design your system</h2><p className="lede mb-12 mt-5">Describe one process. The outline on the right shows what we would build for it.</p><SystemDesigner /></div></section>
          <section className="border-t border-line"><div className="wrap section"><h2 className="t2 mb-10 max-w-[18ch]">Interfaces you can try now</h2><Products /></div></section>
        </>
      )}

      <section id="planner" className="scroll-mt-16 border-t border-line bg-subtle">
        <div className="wrap section"><h2 className="t2 mb-12 max-w-[20ch]">{c.plan}</h2><Tool /></div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid md:grid-cols-2">
          {verticals.filter((x) => x.id !== v.id).map((o) => (
            <Link key={o.id} href={`/${o.id}`} className="group block border-line py-12 max-md:[&+a]:border-t md:py-16 md:[&+a]:border-l md:[&+a]:pl-12">
              <span className="t3 block group-hover:text-accent">{o.title}</span>
              <span className="mt-2 block max-w-[46ch] text-muted">{o.blurb}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
