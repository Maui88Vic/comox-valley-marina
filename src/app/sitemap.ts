import type { MetadataRoute } from "next";

const BASE = "https://comoxvalleymarina.com";

const slugs = [
  "cruising-desolation-sound",
  "sea-to-ski-comox",
  "inside-passage-planning",
  "tidal-patterns-georgia-strait",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0, changeFrequency: "monthly" as const },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: "yearly" as const },
    { url: `${BASE}/rates`, priority: 0.9, changeFrequency: "yearly" as const },
    { url: `${BASE}/reservations`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${BASE}/location`, priority: 0.8, changeFrequency: "yearly" as const },
    { url: `${BASE}/nearby`, priority: 0.6, changeFrequency: "yearly" as const },
    { url: `${BASE}/comox-valley`, priority: 0.7, changeFrequency: "yearly" as const },
    { url: `${BASE}/contact`, priority: 0.7, changeFrequency: "yearly" as const },
    { url: `${BASE}/blog`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${BASE}/tools`, priority: 0.6, changeFrequency: "monthly" as const },
  ];

  const blogPages = slugs.map((slug) => ({
    url: `${BASE}/blog/${slug}`,
    priority: 0.6,
    changeFrequency: "yearly" as const,
  }));

  return [...staticPages, ...blogPages];
}
