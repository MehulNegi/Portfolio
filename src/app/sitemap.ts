import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/about", "/open-source"].map(
    (path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE.url}/projects/${project.slug}`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "monthly" as const,
    priority: project.featuredRank ? 0.9 : 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
