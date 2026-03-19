import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://abhijeetkc.com.np/sitemap.xml",
    host: "https://abhijeetkc.com.np",
  };
}
