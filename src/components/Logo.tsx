/* eslint-disable @next/next/no-img-element -- static export; pre-optimised brand PNGs */


type Layout = "horizontal" | "stacked" | "icon";
/** dark = placed on a dark surface, light = placed on a light surface, mono/white = single-colour contexts */
type Tone = "dark" | "light" | "mono" | "white";

const toneFile: Record<Tone, string> = {
  dark: "color-dark-bg",
  light: "color-light-bg",
  mono: "mono",
  white: "white",
};

// Intrinsic aspect ratios of the provided logo kit (width / height).
const ratio: Record<string, number> = {
  horizontal: 1600 / 445,
  "horizontal-tagline": 2400 / 618,
  stacked: 1600 / 1219,
  icon: 1,
};

export function logoSrc(layout: Layout, tone: Tone, tagline = false) {
  const key = layout === "horizontal" && tagline ? "horizontal-tagline" : layout;
  const size = key === "icon" ? 512 : key === "horizontal-tagline" ? 1200 : 800;
  return { src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/${key}-${toneFile[tone]}-${size}.png`, key };
}

interface Props {
  layout?: Layout;
  tone?: Tone;
  tagline?: boolean;
  /** rendered height in px */
  height?: number;
  priority?: boolean;
  className?: string;
}

/** Uses the supplied logo files unmodified; only picks the right variant for the surface. */
export function Logo({ layout = "horizontal", tone = "dark", tagline = false, height = 32, priority, className }: Props) {
  const { src, key } = logoSrc(layout, tone, tagline);
  const w = Math.round(height * ratio[key]);
  return (
    <img src={src} alt="Stackro Systems" width={w} height={height} fetchPriority={priority ? "high" : undefined} className={className} style={{ height, width: "auto" }} />
  );
}
