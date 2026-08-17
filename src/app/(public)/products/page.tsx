import { Suspense } from "react";

import { ProductGrid } from "@/features/catalog/components/product-grid";
import { ProductListing } from "@/features/catalog/components/product-listing";

export const metadata = {
  title: "Shop Fragrances",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="mb-8 space-y-2">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
          The Collection
        </p>
        <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">Shop All Fragrances</h1>
      </div>

      <Suspense fallback={<ProductGrid products={[]} isLoading skeletonCount={12} />}>
        <ProductListing />
      </Suspense>
    </div>
  );
}
