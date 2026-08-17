"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ROUTES } from "@/constants/routes";
import { queryKeys } from "@/lib/query/query-keys";

// NOTE: scentreme-server does not expose a POST /auth/logout endpoint, so
// there is no server-side call that can clear the httpOnly accessToken /
// refreshToken cookies. This only clears client-side query state - the
// existing cookies remain valid until they expire. Flagged as a backend
// gap; add a real call here once a logout endpoint exists.
export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return () => {
    queryClient.removeQueries({ queryKey: queryKeys.auth.me });
    toast.success("Signed out");
    router.push(ROUTES.home);
    router.refresh();
  };
}
