import { MetadataRoute } from "next";
import { restaurantConfig } from "@/data/restaurant";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = restaurantConfig.seo.canonicalUrl;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
