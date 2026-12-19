import { departments } from "@/data/automation";

export function Departments() {
  return (
    <div role="table" aria-label="Processes we automate, by department" className="border-t border-line-strong">
      <div role="row" className="hidden grid-cols-[1fr_1.7fr_1.7fr] gap-10 py-3 md:grid">
        <span role="columnheader" className="label">Team</span><span role="columnheader" className="label">How it usually works</span><span role="columnheader" className="label">With a system in place</span>
      </div>
      {departments.map((d) => (
        <div role="row" key={d.name} className="grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[1fr_1.7fr_1.7fr]">
          <span role="rowheader" className="t3">{d.name}</span>
          <span role="cell" className="max-w-[38ch] text-muted">{d.today}</span>
          <span role="cell" className="max-w-[42ch] font-medium">{d.system}</span>
        </div>
      ))}
    </div>
  );
}
