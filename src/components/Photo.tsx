/* eslint-disable @next/next/no-img-element -- static export */
import { asset } from "@/lib/asset";

interface Props { name: string; alt: string; w: number; h: number; className?: string; priority?: boolean }

/** Stock photography from /public/images (Unsplash licence, see docs/PHOTO-CREDITS.md). */
export function Photo({ name, alt, w, h, className = "", priority }: Props) {
  return (
    <img src={asset(`/images/${name}.jpg`)} alt={alt} width={w} height={h} loading={priority ? "eager" : "lazy"} decoding="async"
      fetchPriority={priority ? "high" : undefined} className={`h-full w-full object-cover ${className}`} />
  );
}
