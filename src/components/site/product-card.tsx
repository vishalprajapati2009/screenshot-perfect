import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/lib/catalogue";

import { ProductImage } from "./product-image";

type Props = { product: Product; categoryName: string };

export function ProductCard({ product, categoryName }: Props) {
  return (
    <article className="group relative flex h-full flex-col border border-border bg-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-steel-line hover:shadow-lg focus-within:-translate-y-1 focus-within:border-signal focus-within:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
        <ProductImage
          photo={product.photos[0]}
          alt={product.name}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.is_featured && (
          <span className="absolute top-3 left-3 border border-signal/40 bg-ink/90 px-2.5 py-1 text-xs font-semibold tracking-wide text-signal">
            Featured
          </span>
        )}
      </div>
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_auto] gap-3 p-5">
        <div className="min-w-0">
          <h3 className="text-lg leading-snug font-semibold">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="after:absolute after:inset-0"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm font-semibold tracking-wide text-signal">{categoryName}</p>
          {product.description && (
            <p className="mt-2 line-clamp-3 text-base leading-snug text-muted-foreground">
              {product.description}
            </p>
          )}
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 text-muted-foreground transition-colors group-hover:text-signal"
        />
      </div>
    </article>
  );
}
