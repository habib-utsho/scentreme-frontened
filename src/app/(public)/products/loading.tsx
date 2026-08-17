import { Skeleton } from "@/components/ui/skeleton";
import { ProductGrid } from "@/features/catalog/components/product-grid";

export default function ProductsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-9 w-64" />
      </div>
      <ProductGrid products={[]} isLoading skeletonCount={12} />
    </div>
  );
}
