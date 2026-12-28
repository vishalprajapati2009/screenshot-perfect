import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";

import { ProductCard } from "@/components/site/product-card";
import { Loading, LoadError, NotFound, PageHeader } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { filterProducts } from "@/lib/catalogue";
import { catalogueQuery } from "@/lib/catalogue-queries";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/")({
  validateSearch: z.object({
    q: z.string().optional().catch(undefined),
    category: z.string().optional().catch(undefined),
  }),
  head: () =>
    seo(
      "Products | Krupal Engineering",
      "Browse pharmaceutical filling, labeling machine and precision-machined components from Krupal Engineering.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogueQuery),
  pendingComponent: Loading,
  errorComponent: LoadError,
  notFoundComponent: NotFound,
  component: Products,
});

function Products() {
  const { data } = useSuspenseQuery(catalogueQuery);
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(q);
  const input = useRef<HTMLInputElement>(null);

  // Follow back/forward and links, without overwriting what the visitor is typing.
  useEffect(() => {
    if (document.activeElement !== input.current) setText(q);
  }, [q]);

  const update = (next: { q?: string; category?: string }) => {
    const merged = { q, category, ...next };
    void navigate({
      to: ".",
      search: {
        ...(merged.q && { q: merged.q }),
        ...(merged.category && { category: merged.category }),
      },
      replace: true,
      resetScroll: false,
    });
  };
  const search = (value: string) => {
    setText(value);
    update({ q: value });
  };

  const products = filterProducts(data, { q, category });
  const names = new Map(data.categories.map((c) => [c.id, c.name]));

  return (
    <>
      <PageHeader title="Products">
        Components and assemblies for filling, labeling and specialised industrial machines.
      </PageHeader>
      <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              ref={input}
              type="search"
              aria-label="Search products"
              placeholder="Search products"
              value={text}
              onChange={(event) => search(event.target.value)}
              className="h-12 w-full rounded-md border border-input bg-card pr-12 pl-11 placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
            />
            {text && (
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Clear search"
                className="absolute top-1 right-1"
                onClick={() => search("")}
              >
                <X />
              </Button>
            )}
          </div>
          <div
            role="group"
            aria-label="Filter by category"
            className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-border"
          >
            {[{ id: "", slug: "", name: "All products" }, ...data.categories].map((item) => {
              const active = item.slug === category;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ category: item.slug })}
                  className={cn(
                    "min-h-11 cursor-pointer rounded-md border border-border px-4 py-2 text-left text-sm font-medium transition-colors lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-4",
                    active
                      ? "border-signal text-signal lg:border-border"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </aside>
        <section aria-label="Product results">
          <p role="status" className="mb-6 text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
          {products.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    categoryName={names.get(product.category_id) ?? ""}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-border bg-card px-6 py-20 text-center">
              <h2 className="text-2xl font-semibold">No matching products</h2>
              <p className="mt-3 text-muted-foreground">Try another word or view every category.</p>
              <Button
                variant="outline"
                size="lg"
                className="mt-7"
                onClick={() => {
                  setText("");
                  update({ q: "", category: "" });
                }}
              >
                Show all products
              </Button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
