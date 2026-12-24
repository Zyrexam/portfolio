import type { MetadataRoute } from "next";
import { ESSAYS } from "@/lib/essays";
import { PROJECTS, projectSlug } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/experience", "/stack", "/articles", "/contact"];
  const projects = PROJECTS.map((project) => `/projects/${projectSlug(project)}`);
  const essays = ESSAYS.map((essay) => `/articles/${essay.slug}`);

  return [...pages, ...projects, ...essays].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
