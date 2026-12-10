import type { MetadataRoute } from "next";
import { featuredProjects, projectPath } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...featuredProjects.map((project) => ({
      url: `${site.url}${projectPath(project)}`,
      changeFrequency: "yearly" as const,
      priority: project.primary ? 0.9 : 0.7,
    })),
  ];
}
