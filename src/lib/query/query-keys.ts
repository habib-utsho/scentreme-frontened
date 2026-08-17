import type {
  BadgeListParams,
  BrandListParams,
  CategoryListParams,
  ProductListParams,
} from "@/types/catalog.types";

export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  catalog: {
    brands: {
      list: (params: BrandListParams = {}) => ["catalog", "brands", "list", params] as const,
    },
    categories: {
      list: (params: CategoryListParams = {}) => ["catalog", "categories", "list", params] as const,
    },
    badges: {
      list: (params: BadgeListParams = {}) => ["catalog", "badges", "list", params] as const,
    },
    products: {
      list: (params: ProductListParams = {}) => ["catalog", "products", "list", params] as const,
      detail: (slug: string) => ["catalog", "products", "detail", slug] as const,
    },
  },
} as const;
