"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ROUTES } from "@/constants/routes";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils/format";
import { useUiStore } from "@/store/ui-store";

const NAV_LINKS = [
  { href: ROUTES.products, label: "Shop" },
  { href: ROUTES.brands, label: "Brands" },
  { href: ROUTES.categories, label: "Categories" },
];

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className={className}>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={cn(
            "text-sm font-medium transition-colors",
            pathname === link.href
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  const { user, isLoading, isAuthenticated, isAdmin, isModerator } = useAuth();
  const logout = useLogout();
  const { isMobileNavOpen, setMobileNavOpen } = useUiStore();

  return (
    <header className="border-border/60 supports-backdrop-filter:bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
          <Logo />
          <NavLinks className="hidden items-center gap-6 lg:flex" />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isLoading ? (
            <Skeleton className="size-9 rounded-full" />
          ) : isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="size-9">
                      <AvatarFallback>
                        {getInitials(user.profile?.name ?? user.email)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                }
              />
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex flex-col">
                  <span className="font-medium">{user.profile?.name ?? user.email}</span>
                  <span className="text-muted-foreground text-xs capitalize">{user.role}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(isAdmin || isModerator) && (
                  <DropdownMenuItem render={<Link href={ROUTES.dashboard}>Dashboard</Link>} />
                )}
                <DropdownMenuItem onSelect={() => logout()}>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" render={<Link href={ROUTES.login}>Sign in</Link>} />
              <Button render={<Link href={ROUTES.register}>Sign up</Link>} />
            </div>
          )}
        </div>
      </div>

      <Sheet open={isMobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <NavLinks
            className="flex flex-col gap-4 px-4"
            onNavigate={() => setMobileNavOpen(false)}
          />
          {!isAuthenticated && !isLoading && (
            <div className="mt-auto flex flex-col gap-2 p-4">
              <Button
                variant="outline"
                render={<Link href={ROUTES.login} onClick={() => setMobileNavOpen(false)} />}
              >
                Sign in
              </Button>
              <Button
                render={<Link href={ROUTES.register} onClick={() => setMobileNavOpen(false)} />}
              >
                Sign up
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </header>
  );
}
