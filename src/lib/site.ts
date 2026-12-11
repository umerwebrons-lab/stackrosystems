export const site = {
  name: "Stackro Systems",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://stackro.com", // TODO: confirm production domain with owner
  tagline: "Build Smarter. Launch Faster. Scale Further.",
  description:
    "Stackro Systems is an integrated technology and business growth partner: custom software, US/UK business formation and digital marketing under one ecosystem.",
  nav: [
    { href: "/build", label: "Build" },
    { href: "/launch", label: "Launch" },
    { href: "/grow", label: "Grow" },
    { href: "/tools", label: "Tools" },
  ],
};
