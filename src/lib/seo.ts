export function seo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Krupal Engineering" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

const publicPaths = [
  "/",
  "/about",
  "/products",
  "/capabilities",
  "/quality",
  "/contact",
  "/privacy",
];

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };
    return entities[character]!;
  });
}

export function buildSitemapXml(origin: string, productSlugs: string[]) {
  const paths = [
    ...publicPaths,
    ...productSlugs.map((slug) => `/products/${encodeURIComponent(slug)}`),
  ];
  const urls = paths
    .map((path) => `  <url><loc>${escapeXml(new URL(path, `${origin}/`).toString())}</loc></url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}
