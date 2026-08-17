import type { Gender, ProductType } from "@/types/catalog.types";

export const GENDER_LABELS: Record<Gender, string> = {
  Male: "Men",
  Female: "Women",
  Other: "Unisex",
};

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  PARFUM: "Parfum",
  EXTRAIT_DE_PARFUM: "Extrait de Parfum",
  EDP: "Eau de Parfum",
  EDT: "Eau de Toilette",
  EDC: "Eau de Cologne",
  ATTAR: "Attar",
  PERFUME_OIL: "Perfume Oil",
  BODY_MIST: "Body Mist",
  BODY_SPRAY: "Body Spray",
  HAIR_MIST: "Hair Mist",
  SOLID_PERFUME: "Solid Perfume",
  OTHER: "Other",
};

// sortBy is passed straight through to a Prisma `orderBy: { [sortBy]: ... }`
// on the backend (product.service.ts#getProducts), so only real top-level
// Product columns are safe values here.
export const PRODUCT_SORT_OPTIONS = [
  { value: "createdAt:desc", label: "Newest", sortBy: "createdAt", sortOrder: "desc" },
  { value: "minPrice:asc", label: "Price: Low to High", sortBy: "minPrice", sortOrder: "asc" },
  { value: "minPrice:desc", label: "Price: High to Low", sortBy: "minPrice", sortOrder: "desc" },
  { value: "name:asc", label: "Name: A to Z", sortBy: "name", sortOrder: "asc" },
] as const;

export type ProductSortValue = (typeof PRODUCT_SORT_OPTIONS)[number]["value"];

export const DEFAULT_PRODUCT_SORT: ProductSortValue = "createdAt:desc";

export const PRODUCT_PAGE_SIZE = 12;

// Cosmetic styling per marketing badge name (Badge model - see schema.prisma
// comment: "New Arrival, Best Seller, Sale, Limited Edition, Alcohol-Free").
// Falls back to a neutral style for any badge name not listed here.
export const BADGE_STYLES: Record<string, string> = {
  "New Arrival": "bg-accent text-accent-foreground",
  "Best Seller": "bg-primary text-primary-foreground",
  "On Sale": "bg-destructive/10 text-destructive",
  "Limited Edition": "bg-foreground text-background",
  "Alcohol-Free": "bg-secondary text-secondary-foreground",
};
