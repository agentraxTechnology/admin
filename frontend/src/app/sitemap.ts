import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://agentrax.com";
  const blogSlugs = ["future-of-ai-in-business-2024","why-choose-nextjs-for-web-development","mobile-app-development-cost-guide","saas-development-best-practices","implementing-devops-pipeline","business-process-automation-guide"];
  const blogEntries = blogSlugs.map((slug) => ({ url: `${baseUrl}/blog/${slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 }));
  return [{ url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 }, { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 }, ...blogEntries];
}
