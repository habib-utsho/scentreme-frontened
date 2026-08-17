import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import type { Brand } from "@/types/catalog.types";

interface BrandCardProps {
  brand: Brand;
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link
      href={`${ROUTES.products}?brandId=${brand.id}`}
      className="group focus-visible:ring-ring focus-visible:ring-offset-background border-border/60 bg-card flex flex-col items-center gap-4 rounded-2xl border p-8 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <div className="bg-muted flex size-16 items-center justify-center overflow-hidden rounded-full">
        {brand.logoUrl ? (
          <Image
            src={brand.logoUrl}
            alt={brand.name}
            width={64}
            height={64}
            className="size-full object-contain"
          />
        ) : (
          <span className="text-foreground/40 font-serif text-2xl">
            {brand.name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <span className="group-hover:text-foreground/80 font-serif text-sm tracking-wide transition-colors">
        {brand.name}
      </span>
    </Link>
  );
}
