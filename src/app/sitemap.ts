import type { MetadataRoute } from "next";
import { industries, regions } from "@/content/site";
import { blogPosts } from "@/content/blog";

const SITE_URL = "https://indigtm.com";

const staticRoutes: MetadataRoute.Sitemap = [
  { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
  { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
  { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
  { url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE_URL}/services/market-entry-strategy`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/market-research`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/india-gtm-strategy`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/india-customer-acquisition`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/distributor-development`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/india-sales-representation`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/entity-setup`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/services/sales-models`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/industries`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE_URL}/countries`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE_URL}/resources`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const industryRoutes: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${SITE_URL}/industries/${industry.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const countryRoutes: MetadataRoute.Sitemap = regions.map((region) => ({
    url: `${SITE_URL}/countries/${region.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...industryRoutes, ...countryRoutes, ...blogRoutes];
}
