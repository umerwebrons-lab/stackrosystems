import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/build", "/launch", "/grow", "/tools", "/contact"].map((p) => ({ url: `${site.url}${p}` }));
}
