import { queryOptions, useQueryClient } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

import { slugify } from "./catalogue";

const BUCKET = "product-images";
const MAX_EDGE = 1800;

export type AdminAccess = { status: "signed-out" | "denied" | "admin"; email: string };

/** Asks the backend who is signed in. The page uses it for display; access rules enforce it. */
export async function getAdminAccess(): Promise<AdminAccess> {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return { status: "signed-out", email: "" };
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return { status: "signed-out", email: "" };
  const allowed = await supabase.rpc("is_admin");
  if (allowed.error) throw new Error(allowed.error.message);
  return { status: allowed.data ? "admin" : "denied", email: data.user.email ?? "" };
}

function check(error: { message: string; code?: string } | null): void {
  if (!error) return;
  if (error.code === "23503") {
    throw new Error("This category still has products. Move or delete them first.");
  }
  console.error(error);
  throw new Error("That didn’t save. Please try again.");
}

export const adminCategoriesQuery = queryOptions({
  queryKey: ["admin", "categories"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug, description, sort_order, is_active, products(count)")
      .order("sort_order")
      .order("name")
      .order("id");
    check(error);
    return data ?? [];
  },
});
export type AdminCategory = Awaited<
  ReturnType<NonNullable<typeof adminCategoriesQuery.queryFn>>
>[number];

export const adminProductsQuery = queryOptions({
  queryKey: ["admin", "products"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("products")
      .select(
        "id, name, slug, category_id, sort_order, is_published, is_featured, product_images(count)",
      )
      .order("sort_order")
      .order("name")
      .order("id");
    check(error);
    return data ?? [];
  },
});

export const adminProductQuery = (id: string) =>
  queryOptions({
    queryKey: ["admin", "product", id],
    enabled: id !== "new",
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select(
          "id, name, slug, category_id, description, is_published, is_featured, product_specifications(id, label, value)",
        )
        .eq("id", id)
        .order("sort_order", { referencedTable: "product_specifications" })
        .maybeSingle();
      check(error);
      return data;
    },
    refetchOnWindowFocus: false,
    staleTime: 0,
    gcTime: 0,
  });

export const adminPhotosQuery = (productId: string) =>
  queryOptions({
    queryKey: ["admin", "photos", productId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("product_images")
        .select("id, storage_path, is_main, sort_order")
        .eq("product_id", productId)
        .order("sort_order")
        .order("id");
      check(error);
      const rows = data ?? [];
      if (rows.length === 0) return [];
      const signed = await supabase.storage.from(BUCKET).createSignedUrls(
        rows.map((row) => row.storage_path),
        3600,
      );
      check(signed.error);
      return rows.map((row, i) => ({ ...row, url: signed.data?.[i]?.signedUrl ?? "" }));
    },
  });
export type AdminPhoto = { id: string; storage_path: string; is_main: boolean; url: string };

/** Refreshes both the admin screens and the public catalogue. */
export function useRefreshCatalogue() {
  const client = useQueryClient();
  return () =>
    Promise.all(
      [["admin"], ["catalogue"], ["product"]].map((queryKey) =>
        client.invalidateQueries({ queryKey }),
      ),
    );
}

export type ProductInput = {
  name: string;
  category_id: string;
  description: string;
  is_published: boolean;
  is_featured: boolean;
  specifications: { label: string; value: string }[];
};

/** Creates or updates a product and returns its id. */
export async function saveProduct(id: string | null, input: ProductInput): Promise<string> {
  const { specifications, ...fields } = input;
  let productId = id;
  if (productId) {
    const { error } = await supabase
      .from("products")
      .update(fields)
      .eq("id", productId)
      .select("id")
      .single();
    check(error);
  } else {
    const last = await supabase
      .from("products")
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();
    check(last.error);
    const row = { ...fields, sort_order: (last.data?.sort_order ?? 0) + 1 };
    const slug = slugify(input.name);
    let created = await supabase
      .from("products")
      .insert({ ...row, slug })
      .select("id")
      .single();
    if (created.error?.code === "23505") {
      const unique = `${slug}-${crypto.randomUUID().slice(0, 6)}`;
      created = await supabase
        .from("products")
        .insert({ ...row, slug: unique })
        .select("id")
        .single();
    }
    check(created.error);
    if (!created.data) throw new Error("That didn’t save. Please try again.");
    productId = created.data.id;
  }
  const specs = await supabase.rpc("replace_specifications", {
    _product_id: productId,
    _specs: specifications,
  });
  if (specs.error && !id) await supabase.from("products").delete().eq("id", productId);
  check(specs.error);
  return productId;
}

export async function setProductFlag(
  id: string,
  change: { is_published: boolean } | { is_featured: boolean },
) {
  const { error } = await supabase
    .from("products")
    .update(change)
    .eq("id", id)
    .select("id")
    .single();
  check(error);
}

export async function deleteProduct(id: string) {
  const photos = await supabase.from("product_images").select("storage_path").eq("product_id", id);
  check(photos.error);
  const { error } = await supabase.from("products").delete().eq("id", id).select("id").single();
  check(error);
  await removeFiles((photos.data ?? []).map((p) => p.storage_path));
}

export type CategoryInput = {
  name: string;
  description: string;
  sort_order: number;
  is_active: boolean;
};

export async function saveCategory(id: string | null, input: CategoryInput) {
  if (id) {
    const { error } = await supabase
      .from("categories")
      .update(input)
      .eq("id", id)
      .select("id")
      .single();
    check(error);
    return;
  }
  const slug = slugify(input.name);
  let { error } = await supabase.from("categories").insert({ ...input, slug });
  if (error?.code === "23505") {
    const unique = `${slug}-${crypto.randomUUID().slice(0, 6)}`;
    ({ error } = await supabase.from("categories").insert({ ...input, slug: unique }));
  }
  check(error);
}

export async function deleteCategory(id: string) {
  const { error } = await supabase.from("categories").delete().eq("id", id).select("id").single();
  check(error);
}

/** Shrinks a photograph in the browser so visitors download a light file. */
async function optimise(file: File): Promise<Blob> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error(`${file.name}: use a JPG, PNG or WebP photograph.`);
  }
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`${file.name}: this photograph couldn’t be read.`);
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.86));
  const result = blob ?? file;
  if (result.size > 10 * 1024 * 1024) throw new Error(`${file.name}: this file is over 10 MB.`);
  return result;
}

const EXTENSIONS: Record<string, string> = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
};

async function uploadFile(productId: string, file: File): Promise<string> {
  const blob = await optimise(file);
  const path = `${productId}/${crypto.randomUUID()}.${EXTENSIONS[blob.type] ?? "jpg"}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: blob.type });
  if (error) {
    console.error(error);
    throw new Error(`${file.name} didn’t upload. Please try again.`);
  }
  return path;
}

async function removeFiles(paths: string[]) {
  if (paths.length === 0) return;
  // The record is already gone, so a file left behind is no longer visible to anyone.
  const { error } = await supabase.storage.from(BUCKET).remove(paths);
  if (error) console.error(error);
}

export async function addPhotos(productId: string, files: File[], existing: AdminPhoto[]) {
  const last = await supabase
    .from("product_images")
    .select("sort_order")
    .eq("product_id", productId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  check(last.error);
  let order = last.data?.sort_order ?? 0;
  let needsMain = !existing.some((p) => p.is_main);
  for (const file of files) {
    const storage_path = await uploadFile(productId, file);
    order += 1;
    const { error } = await supabase
      .from("product_images")
      .insert({ product_id: productId, storage_path, sort_order: order, is_main: needsMain });
    if (error) await removeFiles([storage_path]);
    check(error);
    needsMain = false;
  }
}

export async function replacePhoto(productId: string, photo: AdminPhoto, file: File) {
  const storage_path = await uploadFile(productId, file);
  const { error } = await supabase
    .from("product_images")
    .update({ storage_path })
    .eq("id", photo.id)
    .select("id")
    .single();
  if (error) await removeFiles([storage_path]);
  check(error);
  await removeFiles([photo.storage_path]);
}

export async function deletePhoto(productId: string, photo: AdminPhoto, rest: AdminPhoto[]) {
  const { error } = await supabase
    .from("product_images")
    .delete()
    .eq("id", photo.id)
    .select("id")
    .single();
  check(error);
  await removeFiles([photo.storage_path]);
  const next = rest[0];
  if (photo.is_main && next) await setMainPhoto(productId, next.id);
}

export async function setMainPhoto(productId: string, imageId: string) {
  const { error } = await supabase.rpc("set_main_image", {
    _product_id: productId,
    _image_id: imageId,
  });
  check(error);
}

export async function reorderPhotos(productId: string, ids: string[]) {
  const { error } = await supabase.rpc("reorder_images", { _product_id: productId, _ids: ids });
  check(error);
}
