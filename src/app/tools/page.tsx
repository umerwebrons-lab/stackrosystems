import type { Metadata } from "next";
import { ToolTabs } from "@/components/tools/ToolTabs";

export const metadata: Metadata = { title: "Planners", description: "Outline your automation system, work out what a manual process costs, estimate a software build, compare US LLC and UK LTD formation, or plan a social media bundle.", alternates: { canonical: "/tools" } };

export default function ToolsPage() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="t1 max-w-[16ch]">Plan it before you talk to us</h1>
      <p className="lede mb-14 mt-6">Choose a planner and put in your own details. Send the result to us and it becomes the start of your brief.</p>
      <ToolTabs />
    </div>
  );
}
