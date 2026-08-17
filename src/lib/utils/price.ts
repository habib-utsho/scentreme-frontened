import type { Product } from "@/types/catalog.types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatPrice(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  return `৳${currencyFormatter.format(Number(value))}`;
}

export interface PriceRange {
  min: number | null;
  max: number | null;
}

// Product.minPrice/maxPrice is a denormalized cache maintained by the
// backend (see product.service.ts#recomputeProductPriceRange). It can be
// null even when active, priced variants exist (e.g. stale/legacy rows),
// so this falls back to computing the range directly from the embedded
// editions/variants for display purposes only.
export function getProductPriceRange(product: Product): PriceRange {
  if (product.minPrice !== null && product.maxPrice !== null) {
    return { min: Number(product.minPrice), max: Number(product.maxPrice) };
  }

  const prices = product.editions
    .flatMap((edition) => edition.variants)
    .filter((variant) => variant.isActive)
    .map((variant) => Number(variant.discountPrice ?? variant.price));

  if (prices.length === 0) return { min: null, max: null };

  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function getProductTotalStock(product: Product): number {
  return product.editions
    .flatMap((edition) => edition.variants)
    .filter((variant) => variant.isActive)
    .reduce((sum, variant) => sum + variant.stock, 0);
}
