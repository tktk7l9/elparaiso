import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteUrl } from "src/lib/site";
import robots from "./robots";
import sitemap from "./sitemap";

describe("sitemap.xml and robots.txt", () => {
  it("lists absolute URLs of pages that exist", () => {
    const urls = sitemap().map(({ url }) => url);
    expect(urls).toContain(siteUrl);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) {
      const page = path.join(process.cwd(), "src/app", new URL(url).pathname, "page.tsx");
      expect(existsSync(page), url).toBe(true);
    }
  });

  it("leaves out the pages that have nothing of their own", () => {
    const paths = sitemap().map(({ url }) => new URL(url).pathname);
    for (const path of ["/store", "/projects", "/melodies/playlist"]) expect(paths).not.toContain(path);
  });

  it("lets crawlers in and points them to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${siteUrl}/sitemap.xml`,
    });
  });
});
