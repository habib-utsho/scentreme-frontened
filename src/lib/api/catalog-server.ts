import "server-only";

import { env } from "@/config/env";
import { toQueryString } from "@/lib/utils/query-string";
import type { ApiSuccessResponse } from "@/types/api.types";
import type {
  Badge,
  BadgeListParams,
  Brand,
  BrandListParams,
  Category,
  CategoryListParams,
  Product,
  ProductListParams,
} from "@/types/catalog.types";

// Server Component-only reads (the Home page): plain `fetch` instead of the
// axios client so Next's own data cache/revalidation applies. These are all
// public, unauthenticated GET endpoints.
const REVALIDATE_SECONDS = 60;

async function getJson<T>(path: string): Promise<ApiSuccessResponse<T>> {
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) {
    throw new Error(`Catalog request failed: GET ${path} (${res.status})`);
  }
  return res.json() as Promise<ApiSuccessResponse<T>>;
}

export const catalogServerApi = {
  getBrands: (params: BrandListParams = {}) => getJson<Brand[]>(`/brand${toQueryString(params)}`),

  getCategories: (params: CategoryListParams = {}) =>
    getJson<Category[]>(`/category${toQueryString(params)}`),

  getBadges: (params: BadgeListParams = {}) => getJson<Badge[]>(`/badge${toQueryString(params)}`),

  getProducts: (params: ProductListParams = {}) =>
    getJson<Product[]>(`/product${toQueryString(params)}`),

  // Returns null on 404 so the page can call notFound() instead of
  // rendering an error state for a route that legitimately doesn't exist.
  getProductBySlug: async (slug: string): Promise<Product | null> => {
    const res = await fetch(`${env.NEXT_PUBLIC_API_URL}/product/slug/${slug}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`Catalog request failed: GET /product/slug/${slug} (${res.status})`);
    }
    const json = (await res.json()) as ApiSuccessResponse<Product>;
    return json.data;
  },
};
