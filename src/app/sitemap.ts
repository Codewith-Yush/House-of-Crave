import { MetadataRoute } from "next";
import { restaurantConfig } from "@/data/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = restaurantConfig.seo.canonicalUrl;
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/menu`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
