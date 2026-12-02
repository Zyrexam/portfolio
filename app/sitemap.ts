import type { MetadataRoute } from "next";
import { PROJECTS, projectSlug } from "@/lib/projects";

const BASE = "https://mohitkumar-six.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/experience", "/stack", "/articles"];
  const projects = PROJECTS.map((project) => `/projects/${projectSlug(project)}`);

  return [...pages, ...projects].map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
