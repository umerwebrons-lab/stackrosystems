import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getVertical, verticals, type VerticalId } from "@/data/services";
import { verticalMedia } from "@/data/media";
import { Photo } from "@/components/Photo";
import { BuildEstimator, FormationCompare, GrowBundle } from "@/components/tools/Tools";
import { CrmDemo } from "@/components/showcase/CrmDemo";
import { MobileDemo } from "@/components/showcase/MobileDemo";

export const generateStaticParams = () => verticals.map((v) => ({ vertical: v.id }));

export async function generateMetadata({ params }: PageProps<"/[vertical]">): Promise<Metadata> {
  const { vertical } = await params;
  const v = verticals.find((x) => x.id === vertical);
  return v ? { title: `${v.name}: ${v.title}`, description: v.blurb, alternates: { canonical: `/${v.id}` } } : {};
}

const tone = { build: "var(--build)", launch: "var(--launch)", grow: "var(--grow)" } as const;
const toolTitle = { build: "Estimate your build.", launch: "Compare US and UK formation.", grow: "Put together a monthly bundle." } as const;
const promise = {
  build: "You own the code, the designs and the accounts. We document what we build so any competent team could pick it up.",
  launch: "We tell you plainly what we can file, what needs your input and what we cannot do, before you pay for anything.",
  grow: "Every campaign reports on leads and cost per lead, not likes. If something is not working, we say so in the monthly report.",
} as const;

export default async function VerticalPage({ params }: PageProps<"/[vertical]">) {
  const { vertical } = await params;
  if (!verticals.some((v) => v.id === vertical)) notFound();
  const v = getVertical(vertical as VerticalId);
  const m = verticalMedia[v.id];
  const Tool = { build: BuildEstimator, launch: FormationCompare, grow: GrowBundle }[v.id];
  const others = verticals.filter((x) => x.id !== v.id);

  return (
    <>
      <section className="mx-auto max-w-[90rem] px-6 pt-16 md:pt-24">
        <div className="h-4 w-40 rounded-full md:w-72" style={{ background: tone[v.id] }} aria-hidden />
        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <h1 className="display text-[clamp(3.6rem,11vw,10.5rem)]">{v.name.replace("Stackro ", "")}</h1>
          <div className="md:pb-4">
            <p className="text-xl font-medium">{v.title}</p>
            <p className="lede mt-3">{v.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={{ pathname: "/contact", query: { interest: v.id } }} className="btn btn-solid">Talk to the {v.pillar} team</Link>
              <a href="#planner" className="btn btn-ghost">Use the planner</a>
            </div>
          </div>
        </div>
        <div className="relative mt-14 aspect-[16/10] overflow-hidden rounded-[2rem] md:aspect-[21/9]">
          <Photo name={m.hero} alt={m.heroAlt} w={1600} h={1067} priority />
          <div className="absolute inset-0 mix-blend-multiply" style={{ background: `linear-gradient(200deg, transparent 35%, ${tone[v.id]})`, opacity: 0.4 }} aria-hidden />
        </div>
      </section>

      <section className="mx-auto grid max-w-[90rem] gap-12 px-6 py-28 md:grid-cols-[1fr_1.6fr] md:py-36">
        <div>
          <h2 className="h2">What we do for you.</h2>
          <p className="lede mt-6">{promise[v.id]}</p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {v.services.map((s) => (
            <li key={s} className="flex gap-4 border-t border-line py-5 text-lg leading-snug">
              <span className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full" style={{ background: tone[v.id] }} aria-hidden />{s}
            </li>
          ))}
        </ul>
      </section>

      {v.id === "build" && (
        <section className="bg-bg-2" aria-labelledby="samples">
          <div className="mx-auto max-w-[90rem] px-6 py-28">
            <h2 id="samples" className="h2 max-w-[16ch]">Click around. This is the standard.</h2>
            <p className="lede mt-5">Interface studies made in-house, not client work.</p>
            <div className="mt-14 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
              <div className="no-scrollbar overflow-x-auto" data-lenis-prevent><div className="h-[30rem] min-w-[44rem] lg:min-w-0"><CrmDemo /></div></div>
              <div className="h-[34rem]"><MobileDemo /></div>
            </div>
          </div>
        </section>
      )}

      <section id="planner" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-[90rem] px-6 py-28 md:py-36">
          <h2 className="h2 mb-14 max-w-[18ch]">{toolTitle[v.id]}</h2>
          <Tool />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[90rem] gap-6 px-6 py-20 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.id} href={`/${o.id}`} className="group block rounded-[2rem] border border-line p-8 transition hover:border-fg md:p-10">
              <div className="h-3 w-24 rounded-full transition-all duration-500 group-hover:w-48" style={{ background: tone[o.id] }} aria-hidden />
              <span className="mt-8 block text-4xl font-bold tracking-[-0.04em] md:text-5xl">{o.name}</span>
              <span className="mt-2 block text-muted">{o.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
