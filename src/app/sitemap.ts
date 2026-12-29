import type { MetadataRoute } from "next";
import { navLinks } from "@/data/company";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map(({ href }) => ({
    url: href === "/" ? siteUrl : `${siteUrl}${href}`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));
}
