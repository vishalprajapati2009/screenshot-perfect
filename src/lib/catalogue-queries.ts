import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";

import { getCatalogue, getProduct } from "./catalogue.functions";

export const catalogueQuery = queryOptions({
  queryKey: ["catalogue"],
  queryFn: () => getCatalogue(),
  staleTime: 60_000,
});

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: async () => {
      const product = await getProduct({ data: { slug } });
      if (!product) throw notFound();
      return product;
    },
    staleTime: 60_000,
    retry: false,
  });
