import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/cart", "/api/"],
    },
    sitemap: "https://acd-arc.com/sitemap.xml",
  };
}