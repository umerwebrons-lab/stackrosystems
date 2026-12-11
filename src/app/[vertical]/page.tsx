import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getVertical, verticals, type VerticalId } from "@/data/services";
import { verticalMedia } from "@/data/media";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { BuildEstimator, FormationCompare, GrowBundle } from "@/components/tools/Tools";

export const generateStaticParams = () => verticals.map((v) => ({ vertical: v.id }));

export async function generateMetadata({ params }: PageProps<"/[vertical]">): Promise<Metadata> {
  const { vertical } = await params;
  const v = verticals.find((x) => x.id === vertical);
  return v ? { title: `${v.name}: ${v.title}`, description: v.blurb, alternates: { canonical: `/${v.id}` } } : {};
}

const toolTitle = { build: "Estimate your build", launch: "Compare your formation options", grow: "Design your marketing bundle" } as const;

export default async function VerticalPage({ params }: PageProps<"/[vertical]">) {
  const { vertical } = await params;
  if (!verticals.some((v) => v.id === vertical)) notFound();
  const v = getVertical(vertical as VerticalId);
  const m = verticalMedia[v.id];
  const Tool = { build: BuildEstimator, launch: FormationCompare, grow: GrowBundle }[v.id];
  const others = verticals.filter((x) => x.id !== v.id);
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 md:grid-cols-12 md:items-center md:pt-24">
        <div className="md:col-span-6">
          <p className="eyebrow">{v.pillar} · {v.title}</p>
          <h1 className="display mt-5 text-6xl leading-[0.98] md:text-8xl">{v.name}</h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{v.blurb}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={{ pathname: "/contact", query: { interest: v.id } }} className="rounded-full bg-fg px-7 py-3.5 text-[15px] font-medium text-bg transition hover:bg-accent">Talk to us</Link>
            <a href="#planner" className="link-line pb-0.5 text-[15px] font-medium">Use the planner ↓</a>
          </div>
        </div>
        <div className="img-zoom aspect-[4/5] overflow-hidden rounded-2xl md:col-span-6 md:aspect-[5/4]">
          <Photo name={m.hero} alt={m.heroAlt} w={1600} h={1067} priority />
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-12">
          <h2 className="display text-4xl leading-tight md:col-span-4 md:text-5xl">What&apos;s <em>included</em></h2>
          <Reveal className="md:col-span-8">
            <ul className="grid gap-x-12 md:grid-cols-2">
              {v.services.map((s) => (<li key={s} className="border-t border-line py-5 text-[17px] leading-snug">{s}</li>))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="planner" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="eyebrow">Planner</p>
          <h2 className="display mb-14 mt-4 text-4xl leading-tight md:text-6xl">{toolTitle[v.id]}</h2>
          <Tool />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="eyebrow">Also from Stackro</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.id} href={`/${o.id}`} className="group flex items-end justify-between border-t border-fg pt-5">
                <span><span className="display block text-4xl">{o.name}</span><span className="mt-1 block text-muted">{o.title}</span></span>
                <span className="text-2xl transition group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
