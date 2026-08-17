"use client";

import { SectionHeader } from "@/components/shared/section-header";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { useProducts } from "@/features/catalog/hooks/use-products";

interface RelatedProductsProps {
  brandId: string;
  excludeProductId: string;
}

export function RelatedProducts({ brandId, excludeProductId }: RelatedProductsProps) {
  const { data, isLoading } = useProducts({ brandId, isActive: true, limit: 5 });

  const products = (data?.data ?? []).filter((p) => p.id !== excludeProductId).slice(0, 4);

  if (!isLoading && products.length === 0) return null;

  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="More to explore" title="From the Same House" />
      <ProductGrid products={products} isLoading={isLoading} skeletonCount={4} />
    </div>
  );
}
