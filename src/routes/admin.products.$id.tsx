import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { PhotoManager } from "@/components/admin/photo-manager";
import { ProductForm } from "@/components/admin/product-form";
import { Button } from "@/components/ui/button";
import { adminCategoriesQuery, adminProductQuery } from "@/lib/admin";

export const Route = createFileRoute("/admin/products/$id")({ component: EditProduct });

const EMPTY = {
  name: "",
  category_id: "",
  description: "",
  is_published: false,
  is_featured: false,
  specifications: [],
};

function EditProduct() {
  const { id } = Route.useParams();
  const navigate = Route.useNavigate();
  const isNew = id === "new";
  const product = useQuery(adminProductQuery(id));
  const categories = useQuery(adminCategoriesQuery);
  const loading = categories.isPending || (!isNew && product.isPending);
  const failed = categories.isError || product.isError;
  const row = product.data;

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        to="/admin"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All products
      </Link>
      <h1 className="mt-5 mb-8 text-3xl font-semibold">
        {isNew ? "Add product" : (row?.name ?? "Edit product")}
      </h1>
      {failed ? (
        <div role="alert">
          <p>This product didn’t load.</p>
          <Button
            variant="outline"
            className="mt-3"
            onClick={() => {
              void categories.refetch();
              if (!isNew) void product.refetch();
            }}
          >
            Try again
          </Button>
        </div>
      ) : loading ? (
        <p role="status" className="text-muted-foreground">
          Loading product…
        </p>
      ) : !isNew && !row ? (
        <p>This product no longer exists.</p>
      ) : (
        <div className="space-y-8">
          <ProductForm
            key={id}
            id={isNew ? null : id}
            categories={categories.data}
            initial={
              row
                ? {
                    name: row.name,
                    category_id: row.category_id,
                    description: row.description,
                    is_published: row.is_published,
                    is_featured: row.is_featured,
                    specifications: row.product_specifications,
                  }
                : EMPTY
            }
            onSaved={(savedId) => {
              if (isNew)
                void navigate({
                  to: "/admin/products/$id",
                  params: { id: savedId },
                  replace: true,
                });
            }}
          />
          {isNew ? (
            <p className="text-sm text-muted-foreground">
              You can upload photographs once the product is added.
            </p>
          ) : (
            <PhotoManager productId={id} />
          )}
        </div>
      )}
    </div>
  );
}
