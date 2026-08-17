"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { SearchBar } from "@/components/shared/search-bar";
import { DEFAULT_PRODUCT_SORT, PRODUCT_PAGE_SIZE, PRODUCT_SORT_OPTIONS } from "@/constants/catalog";
import { ProductFilters } from "@/features/catalog/components/product-filters";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { useProducts } from "@/features/catalog/hooks/use-products";
import type { Gender, ProductListParams } from "@/types/catalog.types";

export function ProductListing() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") ?? "1") || 1;
  const sortValue = searchParams.get("sort") ?? DEFAULT_PRODUCT_SORT;
  const sortOption =
    PRODUCT_SORT_OPTIONS.find((o) => o.value === sortValue) ?? PRODUCT_SORT_OPTIONS[0];

  // Not memoized: TanStack Query hashes queryKey by value, not by object
  // identity, so a fresh params object each render is not a performance
  // concern here.
  const params: ProductListParams = {
    page,
    limit: PRODUCT_PAGE_SIZE,
    isActive: true,
    sortBy: sortOption.sortBy,
    sortOrder: sortOption.sortOrder,
    searchTerm: searchParams.get("q") || undefined,
    brandId: searchParams.get("brandId") || undefined,
    categoryId: searchParams.get("categoryId") || undefined,
    badgeId: searchParams.get("badgeId") || undefined,
    genderTag: (searchParams.get("genderTag") as Gender | null) || undefined,
  };

  const { data, isLoading, isError } = useProducts(params);

  const handleSearch = (value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value) {
      next.set("q", value);
    } else {
      next.delete("q");
    }
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const buildPageHref = (targetPage: number) => {
    const next = new URLSearchParams(searchParams.toString());
    next.set("page", String(targetPage));
    return `${pathname}?${next.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          defaultValue={searchParams.get("q") ?? ""}
          onSearch={handleSearch}
          placeholder="Search fragrances, brands..."
          className="sm:max-w-xs"
        />
        <ProductFilters />
      </div>

      {isError ? (
        <EmptyState
          title="Something went wrong"
          description="We couldn't load products right now. Please try again in a moment."
        />
      ) : !isLoading && data?.data.length === 0 ? (
        <EmptyState
          title="No products found"
          description="Try adjusting your filters or search term."
        />
      ) : (
        <>
          <ProductGrid products={data?.data ?? []} isLoading={isLoading} priorityCount={4} />
          {data?.meta && (
            <Pagination
              page={data.meta.page}
              totalPage={data.meta.totalPage}
              buildHref={buildPageHref}
              className="pt-4"
            />
          )}
        </>
      )}
    </div>
  );
}
