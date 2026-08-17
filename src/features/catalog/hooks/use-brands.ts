"use client";

import { useQuery } from "@tanstack/react-query";

import { brandApi } from "@/features/catalog/api/brand.api";
import { queryKeys } from "@/lib/query/query-keys";
import type { BrandListParams } from "@/types/catalog.types";

export function useBrands(params: BrandListParams = {}) {
  return useQuery({
    queryKey: queryKeys.catalog.brands.list(params),
    queryFn: () => brandApi.getBrands(params),
    staleTime: 5 * 60 * 1000,
  });
}
