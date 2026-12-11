/**
 * PLACEHOLDER PRICING — NOT APPROVED BY THE OWNER.
 * All figures are illustrative planning ranges (USD) used by the interactive
 * calculators. Replace with approved numbers before launch.
 * Tracked in docs/OWNER-APPROVALS.md.
 */

export interface Option {
  id: string;
  label: string;
  hint?: string;
  min: number;
  max: number;
}

// ---- Build: project estimator ----
export const buildTypes: Option[] = [
  { id: "website", label: "Custom website", hint: "Marketing or brand site", min: 1500, max: 6000 },
  { id: "cms", label: "Custom CMS", hint: "Editable content platform", min: 4000, max: 12000 },
  { id: "webapp", label: "Web application", hint: "Portals, tools, internal systems", min: 8000, max: 30000 },
  { id: "saas", label: "SaaS product", hint: "Multi-tenant subscription product", min: 15000, max: 60000 },
  { id: "mobile", label: "Mobile app (Android + iOS)", min: 12000, max: 45000 },
  { id: "pos", label: "POS software", hint: "Retail or restaurant", min: 9000, max: 35000 },
  { id: "bms", label: "Business management software", min: 10000, max: 40000 },
];

export const buildAddons: Option[] = [
  { id: "dashboard", label: "Dashboard / admin panel", min: 2000, max: 8000 },
  { id: "api", label: "API integrations", hint: "Per 2–3 integrations", min: 1500, max: 6000 },
  { id: "automation", label: "Workflow automation", min: 1500, max: 7000 },
];

export const complexity = [
  { id: "lean", label: "Lean", factor: 0.8 },
  { id: "standard", label: "Standard", factor: 1 },
  { id: "advanced", label: "Advanced", factor: 1.4 },
];

// ---- Launch: formation comparison ----
export interface Formation {
  id: "us-llc" | "uk-ltd";
  name: string;
  jurisdiction: string;
  summary: string;
  serviceFee: [number, number];
  bestFor: string[];
  considerations: string[];
  timeline: string;
}

export const formations: Formation[] = [
  {
    id: "us-llc",
    name: "US LLC",
    jurisdiction: "United States (state-level)",
    summary:
      "Flexible limited liability company, formed in the state you choose.",
    serviceFee: [149, 399],
    bestFor: ["Online and service businesses", "International founders selling to US customers", "Simple ownership structures"],
    considerations: [
      "State choice affects fees, annual reports and taxes",
      "Registered agent required in the formation state",
      "EIN assistance is subject to eligibility and availability",
    ],
    timeline: "Typically days to a few weeks, depending on the state",
  },
  {
    id: "uk-ltd",
    name: "UK LTD",
    jurisdiction: "United Kingdom (Companies House)",
    summary:
      "Private company limited by shares, registered with Companies House.",
    serviceFee: [99, 349],
    bestFor: ["Founders wanting a UK-based presence", "Businesses planning to take on investors", "Clear director and shareholder structure"],
    considerations: [
      "Requires a UK registered office address",
      "Annual confirmation statement and accounts filing",
      "Directors must meet Companies House identity verification rules",
    ],
    timeline: "Typically a few working days once documents are in order",
  },
];

export const launchExtras: Option[] = [
  { id: "agent", label: "Registered agent service", hint: "Subject to availability", min: 50, max: 150 },
  { id: "ein", label: "EIN application assistance", hint: "Subject to eligibility", min: 70, max: 200 },
  { id: "docs", label: "Formation documentation support", min: 50, max: 150 },
];

// ---- Grow: social bundle ----
export const growPlatforms: Option[] = [
  { id: "facebook", label: "Facebook", min: 250, max: 500 },
  { id: "instagram", label: "Instagram", min: 250, max: 500 },
];

export const growServices: Option[] = [
  { id: "strategy", label: "Social media strategy", min: 300, max: 800 },
  { id: "calendar", label: "Content calendar", min: 200, max: 500 },
  { id: "design", label: "Graphic design", hint: "Per month", min: 300, max: 900 },
  { id: "reels", label: "Short-form video / reels", hint: "Per month", min: 400, max: 1400 },
  { id: "ads", label: "Meta Ads management", hint: "Management fee, excludes ad spend", min: 400, max: 1500 },
  { id: "leadgen", label: "Lead generation campaign", min: 500, max: 1800 },
  { id: "reporting", label: "Performance reporting", min: 150, max: 400 },
];

export const sumRange = (opts: Option[], selected: string[]): [number, number] =>
  opts
    .filter((o) => selected.includes(o.id))
    .reduce<[number, number]>((a, o) => [a[0] + o.min, a[1] + o.max], [0, 0]);

export const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
