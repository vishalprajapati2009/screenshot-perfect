import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const sitemap = new URL("/sitemap.xml", request.url).toString();
        return new Response(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${sitemap}\n`, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      },
    },
  },
});
