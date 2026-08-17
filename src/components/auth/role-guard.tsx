"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { FullPageSpinner } from "@/components/shared/full-page-spinner";
import { ROUTES } from "@/constants/routes";
import type { Role } from "@/constants/roles";
import { useAuth } from "@/hooks/use-auth";

interface RoleGuardProps {
  allowedRoles: Role[];
  children: React.ReactNode;
}

// Client-side gate: the real authorization boundary is the backend
// (`auth(...roles)` in scentreme-server middleware/auth.ts) - this only
// avoids flashing protected UI and redirects unauthenticated/wrong-role
// visitors away. See proxy.ts for why the edge proxy's cookie check
// alone cannot be relied on across every deployment topology.
export function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  const isForbidden = Boolean(user) && !allowedRoles.includes(user!.role);

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace(ROUTES.login);
      return;
    }
    if (isForbidden) {
      router.replace(ROUTES.home);
    }
  }, [isLoading, isAuthenticated, isForbidden, router]);

  if (isLoading || !isAuthenticated || isForbidden) {
    return <FullPageSpinner />;
  }

  return <>{children}</>;
}
