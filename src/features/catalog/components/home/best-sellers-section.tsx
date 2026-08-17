import { SectionHeader } from "@/components/shared/section-header";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import type { Product } from "@/types/catalog.types";

export function BestSellersSection({
  products,
  badgeId,
}: {
  products: Product[];
  badgeId: string | null;
}) {
  if (!badgeId || products.length === 0) return null;

  return (
    <section className="bg-muted/40 border-border/60 border-y">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Customer Favorites"
          title="Best Sellers"
          description="The fragrances our community reaches for again and again."
          viewAllHref={`/products?badgeId=${badgeId}`}
          className="mb-8"
        />
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
