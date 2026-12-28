import { createFileRoute } from "@tanstack/react-router";

import { createPublicClient } from "@/lib/supabase-public.server";

// Serves product photographs with the visitor's access: storage rules return a file only
// when it belongs to a published product.
export const Route = createFileRoute("/api/public/photos/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.(webp|jpg|png)$/.test(path)) {
          return new Response("Not found", { status: 404 });
        }
        const { data, error } = await createPublicClient()
          .storage.from("product-images")
          .download(path);
        if (error || !data) return new Response("Not found", { status: 404 });
        return new Response(data.stream(), {
          headers: {
            "Content-Type": data.type,
            "Cache-Control": "public, max-age=3600",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
