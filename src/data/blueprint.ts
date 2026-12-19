/** Turns a visitor's answers into a first system outline. Plain rules, no AI and no invented estimates. */
export const triggers = [
  { id: "email", label: "An email arrives", source: "Email inbox" },
  { id: "form", label: "Someone fills in a form", source: "Website form" },
  { id: "order", label: "An order is placed", source: "Online shop" },
  { id: "doc", label: "A document is uploaded", source: "File storage" },
  { id: "time", label: "A day or time comes round", source: "Schedule" },
];
export const jobs = [
  { id: "read", label: "Read documents", part: "Document reader", ai: true, step: "It reads the document and pulls out the fields you need" },
  { id: "sort", label: "Sort and route", part: "Message classifier", ai: true, step: "It works out what this is about and who should have it" },
  { id: "match", label: "Check against records", part: "Record matching", ai: false, step: "It looks up the matching record and compares the two" },
  { id: "draft", label: "Draft a reply", part: "Reply drafter", ai: true, step: "It drafts a reply using the details it found" },
  { id: "update", label: "Update other systems", part: "System updates", ai: false, step: "It updates every connected tool at once" },
  { id: "remind", label: "Chase and remind", part: "Reminders", ai: false, step: "It sets a reminder and follows up until there is an answer" },
  { id: "report", label: "Build a report", part: "Report builder", ai: false, step: "It adds the result to your report" },
];
export const tools = ["CRM", "Accounting", "Online shop", "Payments", "Calendar", "Spreadsheets", "Team chat", "Courier"];
export const oversight = [
  { id: "all", label: "Approve everything", step: "A person approves it before anything is sent or changed" },
  { id: "some", label: "Only unusual cases", step: "Normal cases continue. Unusual ones wait for a person" },
  { id: "none", label: "Nothing, just tell me", step: "It completes the work and tells your team it is done" },
];

export interface Answers { trigger: string; jobs: string[]; tools: string[]; oversight: string }

export function blueprint(a: Answers) {
  const trig = triggers.find((t) => t.id === a.trigger)!;
  const picked = jobs.filter((j) => a.jobs.includes(j.id));
  const person = oversight.find((o) => o.id === a.oversight)!;
  const ai = picked.filter((j) => j.ai);
  const has = (id: string) => a.jobs.includes(id);
  const layers = [
    { name: "Interfaces", parts: [...(a.oversight !== "none" ? ["Approval screen"] : []), "Run log", ...(has("report") ? ["Live report"] : [])] },
    { name: "Automation", parts: ["Work queue", ...picked.filter((j) => !j.ai).map((j) => j.part), ...(a.oversight === "some" ? ["Your rules"] : []), "Retries and alerts"] },
    { name: "Intelligence", parts: ai.length ? [...ai.map((j) => j.part), "Confidence limit"] : [] },
    { name: "Data", parts: ["Run history", ...(has("read") || a.trigger === "doc" ? ["Document archive"] : []), ...(has("match") || a.tools.includes("CRM") ? ["Customer and order record"] : [])] },
    { name: "Connections", parts: [...new Set([trig.source, ...a.tools])] },
  ];
  const work = picked.filter((j) => j.id !== "report" && j.id !== "update" && j.id !== "remind").map((j) => j.step);
  const after = picked.filter((j) => j.id === "update" || j.id === "remind" || j.id === "report").map((j) => j.step);
  const run = a.oversight === "none" ? [trig.label, ...work, ...after, person.step] : [trig.label, ...work, person.step, ...after];
  const summary = `System outline\nStarts when: ${trig.label.toLowerCase()}\nWork: ${picked.map((j) => j.label.toLowerCase()).join(", ") || "not chosen"}\nTools: ${a.tools.join(", ") || "not chosen"}\nA person should: ${person.label.toLowerCase()}\n\nMore about the process: `;
  return { layers, run, summary };
}
