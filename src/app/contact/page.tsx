import type { Metadata } from "next";
import { Suspense } from "react";
import { PrefilledForm } from "@/components/ContactForm";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "Start a project", description: "Tell us what you want to build, launch or grow.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-12 md:py-28">
      <div className="md:col-span-7">
        <p className="eyebrow">Start a project</p>
        <h1 className="display mt-4 text-5xl leading-[1] md:text-7xl">Tell us what you&apos;re <em>building.</em></h1>
        <p className="mb-12 mt-6 max-w-lg text-lg text-muted">A few lines is plenty. If you used one of our planners, your estimate is already filled in below.</p>
        <Suspense fallback={null}><PrefilledForm /></Suspense>
      </div>
      <div className="hidden md:col-span-5 md:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-2xl">
          <Photo name="launch-handshake" alt="Two partners meeting in a bright modern office" w={1600} h={1067} />
        </div>
      </div>
    </div>
  );
}
