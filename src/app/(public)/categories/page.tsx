import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { CategoryCard } from "@/features/catalog/components/category-card";
import { catalogServerApi } from "@/lib/api/catalog-server";

export const metadata = {
  title: "Categories",
};

const PAGE_SIZE = 24;

interface CategoriesPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function CategoriesPage({ searchParams }: CategoriesPageProps) {
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam ?? "1") || 1;

  const { data: categories, meta } = await catalogServerApi.getCategories({
    isActive: true,
    page,
    limit: PAGE_SIZE,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="mb-8 space-y-2">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
          Shop By
        </p>
        <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">All Categories</h1>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          title="No categories yet"
          description="Our catalog structure is still being curated - check back soon."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
          <Pagination
            page={meta?.page ?? 1}
            totalPage={meta?.totalPage ?? 1}
            buildHref={(p) => `/categories?page=${p}`}
            className="pt-10"
          />
        </>
      )}
    </div>
  );
}
