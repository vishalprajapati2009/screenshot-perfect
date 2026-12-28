import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { orderPhotos, type Catalogue, type ProductDetail } from "./catalogue";
import { createPublicClient } from "./supabase-public.server";

const PRODUCT_FIELDS =
  "id, name, slug, description, category_id, is_featured, photos:product_images(id, storage_path, is_main, sort_order)" as const;

export const getCatalogue = createServerFn({ method: "GET" }).handler(
  async (): Promise<Catalogue> => {
    const db = createPublicClient();
    const [categories, products] = await Promise.all([
      db
        .from("categories")
        .select("id, name, slug, description")
        .order("sort_order")
        .order("name")
        .order("id"),
      db.from("products").select(PRODUCT_FIELDS).order("sort_order").order("name").order("id"),
    ]);
    if (categories.error) throw new Error(categories.error.message);
    if (products.error) throw new Error(products.error.message);
    return {
      categories: categories.data,
      products: products.data.map((p) => ({ ...p, photos: orderPhotos(p.photos) })),
    };
  },
);

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string() }).parse(d))
  .handler(async ({ data }): Promise<ProductDetail | null> => {
    const { data: row, error } = await createPublicClient()
      .from("products")
      .select(`${PRODUCT_FIELDS}, specifications:product_specifications(id, label, value)`)
      .eq("slug", data.slug)
      .order("sort_order", { referencedTable: "product_specifications" })
      .maybeSingle();
    if (error) throw new Error(error.message);
    return row && { ...row, photos: orderPhotos(row.photos) };
  });
