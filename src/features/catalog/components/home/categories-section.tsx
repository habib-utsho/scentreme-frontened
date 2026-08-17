import { SectionHeader } from "@/components/shared/section-header";
import { ROUTES } from "@/constants/routes";
import { CategoryCard } from "@/features/catalog/components/category-card";
import type { Category } from "@/types/catalog.types";

export function CategoriesSection({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionHeader
        eyebrow="Shop By"
        title="Categories"
        viewAllHref={ROUTES.categories}
        className="mb-8"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
