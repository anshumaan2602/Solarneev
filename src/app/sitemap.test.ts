import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { pageMetadata } from "./_shared/metadata";
import robots from "./robots";
import sitemap from "./sitemap";

const abs = (path: unknown) => new URL(String(path), site.url).href;

describe("sitemap.xml", () => {
  it.each(["en", "hi"] as const)("lists the %s page at its canonical address, with the page's language links", (lang) => {
    const { alternates } = pageMetadata(lang);
    const entry = sitemap().find((e) => e.url === abs(alternates?.canonical));
    expect(entry).toBeDefined();
    const languages = Object.entries(alternates?.languages ?? {}).map(([code, path]) => [code, abs(path)]);
    expect(entry?.alternates?.languages).toEqual(Object.fromEntries(languages));
  });

  it("lists only those two pages", () => {
    expect(sitemap()).toHaveLength(2);
  });
});

describe("robots.txt", () => {
  it("lets crawlers read the site and points them at the sitemap", () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: abs("/sitemap.xml") });
  });
});
