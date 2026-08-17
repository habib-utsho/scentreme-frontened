import Image from "next/image";
import Link from "next/link";

import { GENDER_LABELS } from "@/constants/catalog";
import { ROUTES } from "@/constants/routes";
import { BadgePill } from "@/features/catalog/components/badge-pill";
import { ProductImagePlaceholder } from "@/features/catalog/components/product-image-placeholder";
import { formatPrice, getProductPriceRange, getProductTotalStock } from "@/lib/utils/price";
import type { Product } from "@/types/catalog.types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const primaryImage = product.images.find((image) => image.isPrimary) ?? product.images[0] ?? null;
  const { min, max } = getProductPriceRange(product);
  const inStock = getProductTotalStock(product) > 0;
  const hasDiscount = product.editions
    .flatMap((e) => e.variants)
    .some((v) => v.isActive && v.discountPrice !== null);
  const visibleBadges = product.badges.slice(0, 2);

  return (
    <Link
      href={ROUTES.productDetail(product.slug)}
      className="group focus-visible:ring-ring focus-visible:ring-offset-background block rounded-2xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <div className="bg-muted relative aspect-[4/5] overflow-hidden rounded-2xl">
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.altText || product.name}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 45vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <ProductImagePlaceholder
            name={product.name}
            className="transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}

        {visibleBadges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {visibleBadges.map((b) => (
              <BadgePill key={b.badge_id} name={b.badge.name} />
            ))}
          </div>
        )}

        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium tracking-wide text-black uppercase">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="mt-3.5 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-muted-foreground text-xs font-medium tracking-[0.15em] uppercase">
            {product.brand.name}
          </p>
          <span className="text-muted-foreground text-[0.7rem] tracking-wide">
            {GENDER_LABELS[product.genderTag]}
          </span>
        </div>
        <h3 className="truncate font-serif text-base leading-snug">{product.name}</h3>
        <div className="flex items-baseline gap-2 pt-0.5">
          {min !== null ? (
            <>
              <span className="text-sm font-medium">{formatPrice(min)}</span>
              {max !== null && max !== min && (
                <span className="text-muted-foreground text-xs">– {formatPrice(max)}</span>
              )}
              {hasDiscount && (
                <span className="bg-destructive/10 text-destructive rounded-full px-1.5 py-0.5 text-[0.65rem] font-medium">
                  Sale
                </span>
              )}
            </>
          ) : (
            <span className="text-muted-foreground text-sm">Price unavailable</span>
          )}
        </div>
      </div>
    </Link>
  );
}
