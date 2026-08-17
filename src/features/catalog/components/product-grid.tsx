import { ProductCardSkeleton } from "@/features/catalog/components/product-card-skeleton";
import { ProductCard } from "@/features/catalog/components/product-card";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/catalog.types";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  skeletonCount?: number;
  priorityCount?: number;
  className?: string;
}

export function ProductGrid({
  products,
  isLoading = false,
  skeletonCount = 8,
  priorityCount = 0,
  className,
}: ProductGridProps) {
  const gridClass = cn("grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4", className);

  if (isLoading) {
    return (
      <div className={gridClass}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className={gridClass}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} priority={i < priorityCount} />
      ))}
    </div>
  );
}
