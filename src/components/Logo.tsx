/* eslint-disable @next/next/no-img-element -- static export; pre-optimised brand PNGs */
import { asset } from "@/lib/asset";

type Layout = "horizontal" | "stacked" | "icon";
/** auto = follows the active theme; others force a fixed variant of the kit */
type Tone = "auto" | "dark" | "light" | "mono" | "white";

const toneFile = { dark: "color-dark-bg", light: "color-light-bg", mono: "mono", white: "white" } as const;

// Intrinsic aspect ratios of the provided logo kit (width / height).
const ratio: Record<string, number> = { horizontal: 1600 / 445, "horizontal-tagline": 2400 / 618, stacked: 1600 / 1219, icon: 1 };

function src(layout: Layout, tone: keyof typeof toneFile, tagline: boolean) {
  const key = layout === "horizontal" && tagline ? "horizontal-tagline" : layout;
  const size = key === "icon" ? 512 : key === "horizontal-tagline" ? 1200 : 800;
  return { url: asset(`/brand/${key}-${toneFile[tone]}-${size}.png`), key };
}

interface Props { layout?: Layout; tone?: Tone; tagline?: boolean; height?: number; priority?: boolean; className?: string }

/** Uses the supplied logo files unmodified; only picks the right variant for the surface. */
export function Logo({ layout = "horizontal", tone = "auto", tagline = false, height = 32, priority, className = "" }: Props) {
  const make = (t: keyof typeof toneFile, cls: string) => {
    const { url, key } = src(layout, t, tagline);
    return <img key={t} src={url} alt={cls ? "" : "Stackro Systems"} aria-hidden={cls ? true : undefined} width={Math.round(height * ratio[key])} height={height}
      fetchPriority={priority ? "high" : undefined} className={`${cls} ${className}`} style={{ height, width: "auto" }} />;
  };
  if (tone !== "auto") return make(tone, "");
  return (
    <span role="img" aria-label="Stackro Systems" className="inline-flex">
      {make("light", "logo-for-light")}
      {make("dark", "logo-for-dark")}
    </span>
  );
}
