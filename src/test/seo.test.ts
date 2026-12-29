import { describe, expect, it } from "vitest";

import { buildSitemapXml } from "@/lib/seo";

describe("buildSitemapXml", () => {
  it("includes public pages and product URLs under the requested site origin", () => {
    const sitemap = buildSitemapXml("https://example.com", ["filling-pump"]);

    expect(sitemap).toContain("<loc>https://example.com/</loc>");
    expect(sitemap).toContain("<loc>https://example.com/products/filling-pump</loc>");
    expect(sitemap).toContain("<loc>https://example.com/contact</loc>");
  });

  it("encodes product slugs as valid sitemap URL paths", () => {
    const sitemap = buildSitemapXml("https://example.com", ["pump & valve"]);

    expect(sitemap).toContain("/products/pump%20%26%20valve");
    expect(sitemap).not.toContain("pump & valve");
  });
});
