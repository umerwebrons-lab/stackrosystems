import type { Metadata } from "next";
import { ToolTabs } from "@/components/tools/ToolTabs";

export const metadata: Metadata = { title: "Interactive tools", description: "Estimate a software build, compare US LLC and UK LTD formation, and design a social media bundle.", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="font-mono text-sm text-cyan">&gt; tools_</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">Design your own package</h1>
      <p className="mt-3 max-w-2xl text-slate-soft">Interactive planners for each Stackro pillar. Ranges are indicative; every engagement is confirmed in a written proposal.</p>
      <div className="mt-12"><ToolTabs /></div>
    </div>
  );
}
