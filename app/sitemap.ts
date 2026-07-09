import type { MetadataRoute } from "next";
import { siteUrlValue } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/products",
    "/services",
    "/farmers",
    "/compost-manure",
    "/gallery",
    "/blog",
    "/contact",
    "/admin/login",
    "/admin/forgot-password",
  ];

  return routes.map((route) => ({
    url: `${siteUrlValue}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
