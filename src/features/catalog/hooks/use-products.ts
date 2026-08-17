"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { productApi } from "@/features/catalog/api/product.api";
import { queryKeys } from "@/lib/query/query-keys";
import type { ProductListParams } from "@/types/catalog.types";

export function useProducts(params: ProductListParams = {}) {
  return useQuery({
    queryKey: queryKeys.catalog.products.list(params),
    queryFn: () => productApi.getProducts(params),
    staleTime: 60 * 1000,
    placeholderData: keepPreviousData,
  });
}
