import type { Metadata } from "next";
import { ToolTabs } from "@/components/tools/ToolTabs";

export const metadata: Metadata = { title: "Planners", description: "Work out what a manual process costs, estimate a software build, compare US LLC and UK LTD formation, or plan a social media bundle.", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="t1 max-w-[16ch]">Work out the numbers first</h1>
      <p className="lede mb-14 mt-6">Choose a planner and put in your own details. Send the result to us and it becomes the start of your brief.</p>
      <ToolTabs />
    </div>
  );
}
