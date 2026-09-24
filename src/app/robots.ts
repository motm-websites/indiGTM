import type { MetadataRoute } from "next";

const SITE_URL = "https://indigtm.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/pseo-sitemap.xml`],
  };
}
