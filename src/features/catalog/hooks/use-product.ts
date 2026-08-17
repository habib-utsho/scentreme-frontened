"use client";

import { useQuery } from "@tanstack/react-query";

import { productApi } from "@/features/catalog/api/product.api";
import { queryKeys } from "@/lib/query/query-keys";

export function useProductBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.catalog.products.detail(slug),
    queryFn: () => productApi.getProductBySlug(slug),
    staleTime: 5 * 60 * 1000,
    enabled: Boolean(slug),
  });
}
