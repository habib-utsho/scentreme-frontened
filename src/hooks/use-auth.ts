"use client";

import { useQuery } from "@tanstack/react-query";

import { ROLES } from "@/constants/roles";
import { authApi } from "@/features/auth/api/auth.api";
import { queryKeys } from "@/lib/query/query-keys";

// Session is derived entirely from GET /profile, which succeeds only when
// a valid accessToken (header or httpOnly cookie) is present. Anonymous
// visitors simply resolve to an errored, non-retried query - no auth
// error is surfaced to the user for this specific query (see
// query-client.ts `meta.silent`).
export function useAuth() {
  const query = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authApi.getMe,
    retry: false,
    refetchOnWindowFocus: false,
    meta: { silent: true },
  });

  const user = query.data ?? null;

  return {
    user,
    isLoading: query.isLoading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === ROLES.ADMIN,
    isModerator: user?.role === ROLES.MODERATOR,
    isCustomer: user?.role === ROLES.CUSTOMER,
    refetch: query.refetch,
  };
}
