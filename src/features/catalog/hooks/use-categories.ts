"use client";

import { useQuery } from "@tanstack/react-query";

import { categoryApi } from "@/features/catalog/api/category.api";
import { queryKeys } from "@/lib/query/query-keys";
import type { CategoryListParams } from "@/types/catalog.types";

export function useCategories(params: CategoryListParams = {}) {
  return useQuery({
    queryKey: queryKeys.catalog.categories.list(params),
    queryFn: () => categoryApi.getCategories(params),
    staleTime: 5 * 60 * 1000,
  });
}
