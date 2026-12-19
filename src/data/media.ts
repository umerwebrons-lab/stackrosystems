import type { VerticalId } from "./services";

// Photography per vertical (Unsplash licence; see docs/PHOTO-CREDITS.md).
export const verticalMedia: Record<VerticalId, { name: string; alt: string; hero: string; heroAlt: string }> = {
  build: { name: "build-code-monitor", alt: "Widescreen monitor filled with source code", hero: "build-code-monitor", heroAlt: "Widescreen monitor filled with source code" },
  launch: { name: "launch-meeting", alt: "Founders and advisers meeting around a table", hero: "launch-handshake", heroAlt: "Two business partners meeting in a bright office" },
  grow: { name: "grow-phone-desk", alt: "A person browsing a social media feed on a phone at a desk", hero: "grow-phone-feed", heroAlt: "Hand holding a phone showing a social media feed" },
};
