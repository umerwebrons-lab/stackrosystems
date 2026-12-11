import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getVertical, verticals, type VerticalId } from "@/data/services";
import { BuildEstimator, FormationCompare, GrowBundle } from "@/components/tools/Tools";

export const generateStaticParams = () => verticals.map((v) => ({ vertical: v.id }));

export async function generateMetadata({ params }: PageProps<"/[vertical]">): Promise<Metadata> {
  const { vertical } = await params;
  const v = verticals.find((x) => x.id === vertical);
  return v ? { title: `${v.name} — ${v.title}`, description: v.blurb, alternates: { canonical: `/${v.id}` } } : {};
}

export default async function VerticalPage({ params }: PageProps<"/[vertical]">) {
  const { vertical } = await params;
  if (!verticals.some((v) => v.id === vertical)) notFound();
  const v = getVertical(vertical as VerticalId);
  const Tool = { build: BuildEstimator, launch: FormationCompare, grow: GrowBundle }[v.id];
  return (
    <>
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-sm" style={{ color: v.accent }}>{v.pillar}</p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">{v.name}</h1>
          <p className="mt-2 text-xl text-slate-soft">{v.title}</p>
          <p className="mt-6 max-w-2xl text-lg text-white/85">{v.blurb}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-slate-soft">What we do</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {v.services.map((s) => (
            <li key={s} className="rounded-xl border border-white/10 bg-ink-2 px-5 py-4"><span style={{ color: v.accent }}>›</span> {s}</li>
          ))}
        </ul>
      </section>
      <section className="border-t border-white/10 bg-ink-2/50">
        <div className="mx-auto max-w-6xl px-5 py-16"><Tool /></div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 text-center">
        <p className="text-slate-soft">Not sure where to start?</p>
        <Link href={{ pathname: "/contact", query: { interest: v.id } }} className="mt-4 inline-block rounded-full bg-cyan px-6 py-3 font-semibold text-ink hover:bg-white">Talk to the {v.pillar} team</Link>
      </section>
    </>
  );
}
