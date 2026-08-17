"use client";

import { useQuery } from "@tanstack/react-query";

import { badgeApi } from "@/features/catalog/api/badge.api";
import { queryKeys } from "@/lib/query/query-keys";
import type { BadgeListParams } from "@/types/catalog.types";

export function useBadges(params: BadgeListParams = {}) {
  return useQuery({
    queryKey: queryKeys.catalog.badges.list(params),
    queryFn: () => badgeApi.getBadges(params),
    staleTime: 5 * 60 * 1000,
  });
}
