import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { BrandCard } from "@/features/catalog/components/brand-card";
import { catalogServerApi } from "@/lib/api/catalog-server";

export const metadata = {
  title: "Brands",
};

const PAGE_SIZE = 24;

interface BrandsPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BrandsPage({ searchParams }: BrandsPageProps) {
  const { page: pageParam } = await searchParams;
  const page = Number(pageParam ?? "1") || 1;

  const { data: brands, meta } = await catalogServerApi.getBrands({
    isActive: true,
    page,
    limit: PAGE_SIZE,
    sortBy: "name",
    sortOrder: "asc",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="mb-8 space-y-2">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
          The Houses
        </p>
        <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">All Brands</h1>
      </div>

      {brands.length === 0 ? (
        <EmptyState
          title="No brands yet"
          description="Check back soon as we welcome new houses to Scentreme."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {brands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
          <Pagination
            page={meta?.page ?? 1}
            totalPage={meta?.totalPage ?? 1}
            buildHref={(p) => `/brands?page=${p}`}
            className="pt-10"
          />
        </>
      )}
    </div>
  );
}
