import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { LANG_PATHS } from "@/lib/langPath";
import { HREFLANG_PATHS } from "./_shared/metadata";

/** The full address of a path on the production site. */
const abs = (path: string) => new URL(path, site.url).href;

// Static export only writes a route's file when it is marked static.
export const dynamic = "force-static";

/**
 * /sitemap.xml for search engines: the English and Hindi pages, each with the same language links
 * the pages carry. Written at build time, so each page's date is the date of the deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = Object.fromEntries(
    Object.entries(HREFLANG_PATHS).map(([code, path]) => [code, abs(path)]),
  ) as typeof HREFLANG_PATHS;
  return Object.values(LANG_PATHS).map((path) => ({ url: abs(path), lastModified, alternates: { languages } }));
}
