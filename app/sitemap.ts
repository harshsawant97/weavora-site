import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://weavora.example.com";
  const routes = [
    "",
    "/our-story",
    "/materials",
    "/products",
    "/sustainability",
    "/for-businesses",
    "/contact",
    "/faq",
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
