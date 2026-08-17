"use client";

import { LayoutDashboard } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { useAuth } from "@/hooks/use-auth";

export function DashboardSidebar() {
  const { user } = useAuth();
  const logout = useLogout();

  return (
    <aside className="border-border/60 flex w-64 shrink-0 flex-col border-r p-4">
      <Logo className="mb-6" />

      <nav className="flex flex-1 flex-col gap-1">
        <Link
          href={ROUTES.dashboard}
          className="hover:bg-accent flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium"
        >
          <LayoutDashboard className="size-4" />
          Overview
        </Link>
      </nav>

      <div className="border-border/60 flex items-center justify-between border-t pt-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{user?.profile?.name ?? user?.email}</p>
          <p className="text-muted-foreground text-xs capitalize">{user?.role}</p>
        </div>
        <ThemeToggle />
      </div>
      <Button variant="outline" size="sm" className="mt-2" onClick={() => logout()}>
        Sign out
      </Button>
    </aside>
  );
}
