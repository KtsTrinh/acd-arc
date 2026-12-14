import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const BASE = "https://acd-arc.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/products`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
  ];

  try {
    const products = await (prisma as any).product.findMany({ where: { active: true }, select: { slug: true, updatedAt: true } });
    for (const p of products) {
      if (!p.slug) continue;
      entries.push({ url: `${BASE}/products/${p.slug}`, lastModified: p.updatedAt || new Date(), changeFrequency: "weekly", priority: 0.8 });
    }
  } catch {}

  return entries;
}