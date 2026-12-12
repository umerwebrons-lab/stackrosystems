import type { Metadata } from "next";
import { ToolTabs } from "@/components/tools/ToolTabs";

export const metadata: Metadata = { title: "Planning tools", description: "Estimate a software build, compare US LLC and UK LTD formation, and design a social media bundle.", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-6 py-20 md:py-28">
            <h1 className="display max-w-3xl text-[clamp(3rem,7vw,6.5rem)]">Design your own package.</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">Interactive planners for each Stackro discipline. Ranges are indicative; every engagement is confirmed in a written proposal.</p>
      <div className="mt-16"><ToolTabs /></div>
    </div>
  );
}
