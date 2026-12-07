import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Static export only writes a route's file when it is marked static.
export const dynamic = "force-static";

/** /robots.txt: crawlers may read the whole site, and find the sitemap here. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).href,
  };
}
