import type { MetadataRoute } from "next";
import { event } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${event.site.url}/sitemap.xml`,
  };
}
