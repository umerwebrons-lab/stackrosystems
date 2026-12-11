import type { VerticalId } from "./services";

// Photography per vertical (Unsplash licence; see docs/PHOTO-CREDITS.md).
export const verticalMedia: Record<VerticalId, { main: string; alt: string; w: number; h: number; hero: string; heroAlt: string }> = {
  build: { main: "build-design-monitor", alt: "A monitor showing code beside landing page designs on a tablet and phone", w: 1600, h: 1067, hero: "build-code-monitor", heroAlt: "Widescreen monitor filled with source code" },
  launch: { main: "launch-meeting", alt: "Founders and advisers meeting around a table", w: 1600, h: 1067, hero: "launch-handshake", heroAlt: "Two business partners meeting in a bright office" },
  grow: { main: "grow-phone-desk", alt: "A person browsing a social media feed on a phone at a desk", w: 1600, h: 1067, hero: "grow-phone-feed", heroAlt: "Hand holding a phone showing a curated social media feed" },
};
