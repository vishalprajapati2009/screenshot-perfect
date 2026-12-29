import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/components/site/product-card";
import { ProductImage } from "@/components/site/product-image";
import { Loading, LoadError, NotFound } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { photoUrl, relatedProducts, type ProductDetail } from "@/lib/catalogue";
import { catalogueQuery, productQuery } from "@/lib/catalogue-queries";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ context, params }) => {
    const [product] = await Promise.all([
      context.queryClient.ensureQueryData(productQuery(params.slug)),
      context.queryClient.ensureQueryData(catalogueQuery),
    ]);
    return { name: product.name, description: product.description };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(
          `${loaderData.name} | Krupal Engineering`,
          loaderData.description.slice(0, 158) || `${loaderData.name} from Krupal Engineering.`,
        )
      : {
          meta: [{ title: "Product | Krupal Engineering" }, { name: "robots", content: "noindex" }],
        },
  pendingComponent: Loading,
  errorComponent: LoadError,
  notFoundComponent: NotFound,
  component: ProductPage,
});

function Gallery({ product }: { product: ProductDetail }) {
  const [index, setIndex] = useState(0);
  const photo = product.photos[index] ?? product.photos[0];
  return (
    <div>
      <div className="aspect-[4/3] overflow-hidden border border-border">
        <ProductImage photo={photo} alt={product.name} priority />
      </div>
      {product.photos.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {product.photos.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                aria-label={`Show photograph ${i + 1} of ${product.photos.length}`}
                aria-pressed={item === photo}
                onClick={() => setIndex(i)}
                className={cn(
                  "aspect-square w-full cursor-pointer overflow-hidden border-2 bg-plate transition-colors",
                  item === photo ? "border-signal" : "border-border hover:border-steel-line",
                )}
              >
                <img
                  src={photoUrl(item)}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { data: catalogue } = useSuspenseQuery(catalogueQuery);
  const category = catalogue.categories.find((c) => c.id === product.category_id);
  const related = relatedProducts(catalogue.products, product);

  return (
    <>
      <div className="shell pt-6 pb-12 md:pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground md:mb-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/products" className="hover:text-foreground">
                Products
              </Link>
            </li>
            {category && (
              <li className="flex items-center gap-2">
                <ChevronRight aria-hidden="true" className="size-4" />
                <Link
                  to="/products"
                  search={{ category: category.slug }}
                  className="hover:text-foreground"
                >
                  {category.name}
                </Link>
              </li>
            )}
          </ol>
        </nav>
        <article className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <Gallery key={product.id} product={product} />
          <div>
            <h1 className="text-3xl leading-tight font-semibold md:text-[2.75rem]">
              {product.name}
            </h1>
            {product.description && (
              <p className="mt-4 text-lg leading-relaxed whitespace-pre-line text-muted-foreground">
                {product.description}
              </p>
            )}
            {product.specifications.length > 0 && (
              <section className="mt-8">
                <h2 className="text-lg font-semibold">Technical specifications</h2>
                <dl className="mt-3 border-t border-border">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.id}
                      className="grid grid-cols-[0.8fr_1fr] gap-6 border-b border-border py-3"
                    >
                      <dt className="text-muted-foreground">{spec.label}</dt>
                      <dd className="font-semibold break-words">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            <Button asChild size="xl" className="mt-8 w-full sm:w-auto">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </article>
      </div>
      {related.length > 0 && (
        <section className="border-t border-border bg-ink">
          <div className="shell py-12 md:py-16">
            <h2 className="text-3xl font-semibold">Related products</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} categoryName={category?.name ?? ""} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
