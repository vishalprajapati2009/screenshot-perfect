import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/lib/catalogue";

import { ProductImage } from "./product-image";

type Props = { product: Product; categoryName: string };

export function ProductCard({ product, categoryName }: Props) {
  return (
    <article className="group relative flex h-full flex-col border border-border bg-card transition-colors duration-300 hover:border-steel-line">
      <div className="aspect-[4/3] overflow-hidden border-b border-border">
        <ProductImage
          photo={product.photos[0]}
          alt={product.name}
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_auto] gap-4 p-6">
        <div>
          <h3 className="text-lg leading-snug font-semibold">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="after:absolute after:inset-0"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">{categoryName}</p>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 text-muted-foreground transition-colors group-hover:text-signal"
        />
      </div>
    </article>
  );
}
