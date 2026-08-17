import Link from "next/link";

import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href={ROUTES.home} className={cn("text-lg font-semibold tracking-tight", className)}>
      {siteConfig.name}
    </Link>
  );
}
