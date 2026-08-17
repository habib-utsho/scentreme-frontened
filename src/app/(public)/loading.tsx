import { Skeleton } from "@/components/ui/skeleton";
import { ProductGrid } from "@/features/catalog/components/product-grid";

export default function HomeLoading() {
  return (
    <div>
      <div className="border-border/60 border-b px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl space-y-6">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-14 w-full max-w-xl" />
          <Skeleton className="h-5 w-full max-w-md" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <ProductGrid products={[]} isLoading skeletonCount={8} />
      </div>
    </div>
  );
}
