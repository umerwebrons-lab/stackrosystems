export type VerticalId = "build" | "launch" | "grow";

export interface Vertical {
  id: VerticalId;
  name: string;
  pillar: string;
  title: string;
  blurb: string;
  services: string[];
}

// Source of truth for confirmed offerings (master brief §3).
// Do not add services here without owner approval — see docs/OWNER-APPROVALS.md.
export const verticals: Vertical[] = [
  {
    id: "build",
    name: "Stackro Build",
    pillar: "Build",
    title: "Automation and software",
    blurb:
      "Systems that take repetitive work off your team, and the software your business runs on: CRMs, web and mobile apps, dashboards, POS and websites.",
    services: [
      "Business workflow automation",
      "API integrations",
      "Business management software",
      "Custom web application development",
      "SaaS application development",
      "Mobile application development (Android and iOS)",
      "POS software for retail and restaurants",
      "Custom dashboards and admin panels",
      "Custom website design and development",
      "Custom CMS development",
    ],
  },
  {
    id: "launch",
    name: "Stackro Launch",
    pillar: "Launch",
    title: "Company formation",
    blurb:
      "Guided company formation for founders, including international entrepreneurs starting in the US or UK.",
    services: [
      "US LLC formation",
      "UK LTD company formation",
      "Business registration assistance",
      "State selection guidance",
      "Formation documentation assistance",
      "Registered agent options (subject to availability)",
      "EIN application assistance (subject to eligibility and availability)",
      "Support for international entrepreneurs",
    ],
  },
  {
    id: "grow",
    name: "Stackro Grow",
    pillar: "Grow",
    title: "Digital marketing",
    blurb:
      "Social media and paid campaigns, planned, produced and reported on every month.",
    services: [
      "Social media management and strategy",
      "Content creation and social calendars",
      "Social media graphic design",
      "Short-form video and reels",
      "Facebook and Instagram advertising",
      "Meta Ads management",
      "Campaign strategy and audience targeting",
      "Lead generation campaigns",
      "Performance monitoring and reporting",
    ],
  },
];

export const getVertical = (id: VerticalId) =>
  verticals.find((v) => v.id === id)!;
