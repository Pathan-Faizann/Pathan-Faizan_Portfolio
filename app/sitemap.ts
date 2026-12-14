import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-14T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
