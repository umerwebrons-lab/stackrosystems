export const site = {
  name: "Stackro Systems",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://stackro.com", // TODO: confirm production domain with owner
  tagline: "Build Smarter. Launch Faster. Scale Further.",
  title: "Stackro Systems: business automation and intelligent software",
  description:
    "Stackro designs and builds systems that take repetitive work off your team: workflow automation, custom software, CRMs, web and mobile apps. Company formation and digital marketing under the same roof.",
  nav: [
    { href: "/build", label: "Automation and software" },
    { href: "/launch", label: "Company formation" },
    { href: "/grow", label: "Digital marketing" },
    { href: "/tools", label: "Planners" },
  ],
};
