export type Category = { id: string; name: string; slug: string; description: string };
export type Photo = { id: string; storage_path: string; is_main: boolean; sort_order: number };
export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_id: string;
  is_featured: boolean;
  photos: Photo[];
};
export type Specification = { id: string; label: string; value: string };
export type ProductDetail = Product & { specifications: Specification[] };
export type Catalogue = { categories: Category[]; products: Product[] };

/** Main photograph first, the rest in the administrator's order. */
export function orderPhotos<T extends { is_main: boolean; sort_order: number }>(photos: T[]): T[] {
  return [...photos].sort(
    (a, b) => Number(b.is_main) - Number(a.is_main) || a.sort_order - b.sort_order,
  );
}

export function filterProducts(
  { categories, products }: Catalogue,
  { q = "", category = "" }: { q?: string; category?: string },
): Product[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const byId = new Map(categories.map((c) => [c.id, c]));
  return products.filter((product) => {
    const own = byId.get(product.category_id);
    if (category && own?.slug !== category) return false;
    const text = `${product.name} ${product.description} ${own?.name ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function relatedProducts(products: Product[], current: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.category_id === current.category_id && p.id !== current.id)
    .slice(0, limit);
}

export const photoUrl = (photo: Photo) => `/api/public/photos/${photo.storage_path}`;

export function slugify(name: string): string {
  return (
    name
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "item"
  );
}
