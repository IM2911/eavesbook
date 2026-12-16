import type { MetadataRoute } from "next";
import { GUIDES } from "@/content/guides";
import { SEASONS } from "@/content/tasks";
import { absoluteUrl, SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = new Date(SITE.lastReviewed)) => ({ url: absoluteUrl(path), lastModified, priority });
  return [
    page("/", 1),
    page("/calendar", 0.9),
    page("/how-often", 0.9),
    page("/checklists", 0.8),
    ...SEASONS.map((s) => page(`/checklists/${s.id}`, 0.8)),
    page("/guides", 0.8),
    ...GUIDES.map((g) => page(`/guides/${g.slug}`, 0.7, new Date(g.updated))),
    page("/about", 0.4),
    page("/credits", 0.1),
    page("/contact", 0.3),
    page("/privacy-policy", 0.2),
    page("/terms", 0.2),
    page("/cookie-policy", 0.2),
  ];
}
