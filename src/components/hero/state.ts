/** Shared, mutable scroll state for the hero. Written by GSAP, read every frame by the 3D scene. */
export const heroState = { p: 0 };

// The five bars + node of the Stackro mark, measured from the 1024px icon in the logo kit.
// cx/cy = centre, w = length (all px). Labels name the business layer each bar becomes.
export const BARS = [
  { cx: 585, cy: 115, w: 690, dark: "#22d3ee", light: "#06b6d4", label: "Websites & apps", sub: "what your customers touch" },
  { cx: 205, cy: 305, w: 275, dark: "#38bdf8", light: "#0ea5e9", label: "Integrations", sub: "APIs that connect it all" },
  { cx: 370, cy: 512, w: 603, dark: "#6366f1", light: "#4f46e5", label: "Business software", sub: "CRM, POS and dashboards" },
  { cx: 792, cy: 719, w: 275, dark: "#8b7cf8", light: "#7c6ff5", label: "Your company", sub: "US LLC or UK LTD" },
  { cx: 412, cy: 909, w: 689, dark: "#a78bfa", light: "#8b5cf6", label: "Growth", sub: "social, content and Meta ads" },
] as const;
export const NODE = { cx: 844, cy: 512, r: 60, halo: 112 };
