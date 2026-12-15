import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { projects } from "@/lib/data";
import { PROFILE_IMAGE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const profileImagePages = ["", "/about"];

  const staticRoutes = ["", "/about", "/projects", "/resume", "/contact"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      ...(profileImagePages.includes(path)
        ? { images: [`${SITE_URL}${PROFILE_IMAGE}`] }
        : {}),
    }),
  );

  const projectRoutes = Object.keys(projects).map((slug) => ({
    url: `${SITE_URL}/projects/${slug}`,
  }));

  return [...staticRoutes, ...projectRoutes];
}
