import type { Metadata } from "next";
import { Suspense } from "react";
import { PrefilledForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Book a process review", description: "Describe a task your team repeats. We’ll tell you whether it can be automated and what we would do first.", alternates: { canonical: "/contact" } };

const next = [
  { t: "We read it", d: "A person reads what you send and replies by email, with questions if we have any." },
  { t: "We talk it through", d: "You walk us through the process on a call. Screen sharing helps." },
  { t: "You get an answer", d: "We tell you whether it’s worth automating, what we would build first and what it would cost." },
];

export default function ContactPage() {
  return (
    <div className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
      <div>
        <h1 className="t1 max-w-[12ch]">Show us what takes too long</h1>
        <p className="lede mt-6">A few lines is plenty. If you used a planner, your numbers are already in the form.</p>
        <h2 className="mt-14 font-medium">What happens next</h2>
        <ol className="mt-4 max-w-[30rem]">
          {next.map((s, i) => <li key={s.t} className="grid grid-cols-[1.75rem_1fr] border-t border-line py-4"><span className="text-muted tabular-nums">{i + 1}</span><div><h3 className="font-medium">{s.t}</h3><p className="text-muted">{s.d}</p></div></li>)}
        </ol>
      </div>
      <div className="window h-fit p-6 md:p-9"><Suspense fallback={null}><PrefilledForm /></Suspense></div>
    </div>
  );
}
