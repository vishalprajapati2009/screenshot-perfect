import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDelete } from "@/components/admin/confirm-delete";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  adminCategoriesQuery,
  adminProductsQuery,
  deleteProduct,
  setProductFlag,
  useRefreshCatalogue,
} from "@/lib/admin";

export const Route = createFileRoute("/admin/")({ component: AdminProducts });

function AdminProducts() {
  const products = useQuery(adminProductsQuery);
  const categories = useQuery(adminCategoriesQuery);
  const refresh = useRefreshCatalogue();
  const action = useMutation({
    mutationFn: ({ run }: { run: () => Promise<void>; done: string }) => run(),
    onSuccess: (_, { done }) => toast.success(done),
    onError: (error) => toast.error(error.message),
    onSettled: () => refresh(),
  });
  const categoryName = (id: string) => categories.data?.find((c) => c.id === id)?.name ?? "";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Products</h1>
        <Button asChild size="lg">
          <Link to="/admin/products/$id" params={{ id: "new" }}>
            <Plus /> Add product
          </Link>
        </Button>
      </div>
      {products.isPending ? (
        <p role="status" className="mt-10 text-muted-foreground">
          Loading products…
        </p>
      ) : products.isError ? (
        <div role="alert" className="mt-10">
          <p>The product list didn’t load.</p>
          <Button variant="outline" className="mt-3" onClick={() => void products.refetch()}>
            Try again
          </Button>
        </div>
      ) : products.data.length === 0 ? (
        <p className="mt-10 border border-border bg-card p-10 text-center text-muted-foreground">
          No products yet. Add the first one.
        </p>
      ) : (
        <ul className="mt-8 border border-border bg-card">
          {products.data.map((product) => {
            const photos = product.product_images[0]?.count ?? 0;
            return (
              <li
                key={product.id}
                className="grid gap-4 border-b border-border p-5 last:border-0 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
              >
                <div className="min-w-0">
                  <Link
                    to="/admin/products/$id"
                    params={{ id: product.id }}
                    className="font-semibold hover:text-signal"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {categoryName(product.category_id)}
                    {" · "}
                    {photos === 0
                      ? "No photographs"
                      : photos === 1
                        ? "1 photograph"
                        : `${photos} photographs`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                  <label className="flex items-center gap-2">
                    <Switch
                      aria-label={`Published: ${product.name}`}
                      checked={product.is_published}
                      disabled={action.isPending}
                      onCheckedChange={(is_published) =>
                        action.mutate({
                          run: () => setProductFlag(product.id, { is_published }),
                          done: is_published ? "Product published" : "Product unpublished",
                        })
                      }
                    />
                    Published
                  </label>
                  <label className="flex items-center gap-2">
                    <Switch
                      aria-label={`Featured: ${product.name}`}
                      checked={product.is_featured}
                      disabled={action.isPending}
                      onCheckedChange={(is_featured) =>
                        action.mutate({
                          run: () => setProductFlag(product.id, { is_featured }),
                          done: is_featured ? "Product featured" : "Product no longer featured",
                        })
                      }
                    />
                    Featured
                  </label>
                  <div className="flex">
                    <Button asChild variant="ghost" size="icon">
                      <Link
                        to="/admin/products/$id"
                        params={{ id: product.id }}
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil />
                      </Link>
                    </Button>
                    <ConfirmDelete
                      title={`Delete ${product.name}?`}
                      description="Its description, specifications and photographs will be removed. This can’t be undone."
                      onConfirm={() =>
                        action.mutate({
                          run: () => deleteProduct(product.id),
                          done: "Product deleted",
                        })
                      }
                    >
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${product.name}`}
                        disabled={action.isPending}
                      >
                        <Trash2 />
                      </Button>
                    </ConfirmDelete>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
