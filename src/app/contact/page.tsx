import type { Metadata } from "next";
import { Suspense } from "react";
import { PrefilledForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Request a proposal", description: "Tell us what you want to build, launch or grow.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <p className="font-mono text-sm text-cyan">&gt; contact_</p>
      <h1 className="mt-3 text-4xl font-bold">Request a proposal</h1>
      <p className="mt-3 mb-10 text-slate-soft">Tell us about your idea. A configured estimate from our tools will be pre-filled below.</p>
      <Suspense fallback={null}>
        <PrefilledForm />
      </Suspense>
    </div>
  );
}
