import { SITE_CONFIG } from "@/lib/constants";

export function generateSitemap() {
  return [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  ];
}

export default function sitemap() {
  return generateSitemap();
}
