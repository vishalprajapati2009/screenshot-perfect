import { createFileRoute } from "@tanstack/react-router";

import { createPublicClient } from "@/lib/supabase-public.server";
import { buildSitemapXml } from "@/lib/seo";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { data, error } = await createPublicClient().from("products").select("slug");
        if (error) throw new Error(`Could not load public products for sitemap: ${error.message}`);

        const xml = buildSitemapXml(
          new URL(request.url).origin,
          data.map((product) => product.slug),
        );
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      },
    },
  },
});
