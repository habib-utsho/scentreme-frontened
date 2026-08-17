import { SectionHeader } from "@/components/shared/section-header";
import { ROUTES } from "@/constants/routes";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import type { Product } from "@/types/catalog.types";

export function NewArrivalsSection({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Just In"
        title="New Arrivals"
        description="The latest additions to our shelves."
        viewAllHref={`${ROUTES.products}?sort=createdAt:desc`}
        className="mb-8"
      />
      <ProductGrid products={products} priorityCount={4} />
    </section>
  );
}
