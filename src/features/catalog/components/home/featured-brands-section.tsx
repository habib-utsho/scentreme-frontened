import { SectionHeader } from "@/components/shared/section-header";
import { ROUTES } from "@/constants/routes";
import { BrandCard } from "@/features/catalog/components/brand-card";
import type { Brand } from "@/types/catalog.types";

export function FeaturedBrandsSection({ brands }: { brands: Brand[] }) {
  if (brands.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionHeader
        eyebrow="The Houses"
        title="Featured Brands"
        viewAllHref={ROUTES.brands}
        className="mb-8"
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {brands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </div>
    </section>
  );
}
