# Krupal Engineering

Catalogue website with a protected `/admin` area. Built with React, TypeScript, Vite, Tailwind CSS and TanStack Start.

- **Run:** `bun install`, then `bun run dev`. **Build:** `bun run build`. **Test:** `bun run test`.
- **Contact details:** set the values in `src/lib/company.ts`.
- **Products, categories, photographs:** managed at `/admin`.
- **Administrators:** sign in with Google; the address must be listed in the `admin_emails` table.
- **Photographs:** stored in the private `product-images` bucket; only those of published products are served.
- **SEO:** `/robots.txt` and `/sitemap.xml` are generated dynamically; the sitemap includes published products only.
