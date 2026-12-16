import type { MetadataRoute } from "next";
import { caseStudies, servicePages, workIndex } from "@/lib/pages";
import { pageUrl } from "@/lib/site";

export const dynamic = "force-static";

const routes: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-11-25" },
  { path: "/privacy/", lastModified: "2026-12-16" },
  { path: "/about/", lastModified: "2026-12-16" },
  { path: "/terms/", lastModified: "2026-12-16" },
  { path: "/accessibility/", lastModified: "2026-12-16" },
  { path: servicePages["web-design"].path, lastModified: "2026-11-25" },
  { path: servicePages["app-development"].path, lastModified: "2026-11-25" },
  { path: servicePages["website-maintenance"].path, lastModified: "2026-12-16" },
  { path: servicePages["website-check"].path, lastModified: "2026-11-25" },
  { path: workIndex.path, lastModified: "2026-11-25" },
  ...Object.values(caseStudies).map((item) => ({ path: item.path, lastModified: "2026-11-25" })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route, index) => ({
    url: pageUrl(route.path),
    lastModified: route.lastModified,
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.7,
  }));
}
