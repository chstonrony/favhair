import { getExamples } from "./lib/style-examples";
import { MENU_URL, MENU_UPDATED, services } from "./lib/salon";
import type { MetadataRoute } from "next";
import { SITE_URL, guides } from "./lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = guides.map((guide) => guide.updated).sort().at(-1) ?? "2026-11-24";
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-23"),
      images: ["salon-hero.jpg", "interior-01.png", "interior-02.png", "interior-03.png", "salon-detail.jpg"].map(file => SITE_URL + "/assets/" + file),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/guide`,
      lastModified: new Date(latestGuide),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: SITE_URL + "/first-visit", lastModified: new Date("2026-12-26") },
    { url: MENU_URL, lastModified: new Date(MENU_UPDATED),
      images: services.map(s => SITE_URL + "/assets/style-" + s.photo + ".png") },
    ...guides.map((guide) => ({
      url: `${SITE_URL}/guide/${guide.slug}`,
      lastModified: new Date(guide.updated),
      images: [...new Set([guide.image.src, ...getExamples(guide.slug).map(look => look.src)])].map(src => SITE_URL + src),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
