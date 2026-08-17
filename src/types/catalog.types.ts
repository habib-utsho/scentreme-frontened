// Mirrors scentreme-server prisma/schema.prisma enums
export type Gender = "Male" | "Female" | "Other";
export type NotePosition = "TOP" | "MIDDLE" | "BASE";
export type ProductType =
  | "PARFUM"
  | "EXTRAIT_DE_PARFUM"
  | "EDP"
  | "EDT"
  | "EDC"
  | "ATTAR"
  | "PERFUME_OIL"
  | "BODY_MIST"
  | "BODY_SPRAY"
  | "HAIR_MIST"
  | "SOLID_PERFUME"
  | "OTHER";

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Badge {
  id: string;
  name: string;
  slug: string;
}

export interface Note {
  id: string;
  name: string;
  slug: string;
}

export interface Accord {
  id: string;
  name: string;
  slug: string;
}

export interface ProductCategoryRef {
  product_id: string;
  category_id: string;
  category: Category;
}

export interface ProductBadgeRef {
  product_id: string;
  badge_id: string;
  badge: Badge;
}

export interface ProductNoteRef {
  product_id: string;
  note_id: string;
  position: NotePosition;
  note: Note;
}

export interface ProductAccordRef {
  product_id: string;
  accord_id: string;
  intensity: number | null;
  accord: Accord;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  altText: string | null;
  isPrimary: boolean;
  sortOrder: number;
  edition_id: string | null;
  variant_id: string | null;
  createdAt: string;
  updatedAt: string;
}

// Decimal fields (sizeMl, price, discountPrice) are serialized as strings by
// Prisma - confirmed against a live GET /product response.
export interface ProductVariant {
  id: string;
  edition_id: string;
  sku: string;
  sizeMl: string;
  price: string;
  discountPrice: string | null;
  stock: number;
  isDecant: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  weightGrams: number | null;
}

export interface ProductEdition {
  id: string;
  product_id: string;
  productType: ProductType;
  variants: ProductVariant[];
}

// Shape returned by GET /product, GET /product/:id and GET /product/slug/:slug
// (product.service.ts `productDetailInclude`)
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  brand_id: string;
  genderTag: Gender;
  minPrice: string | null;
  maxPrice: string | null;
  createdAt: string;
  updatedAt: string;
  brand: Brand;
  categories: ProductCategoryRef[];
  badges: ProductBadgeRef[];
  notes: ProductNoteRef[];
  accords: ProductAccordRef[];
  images: ProductImage[];
  editions: ProductEdition[];
}

// Query params accepted by each catalog list endpoint - see
// scentreme-server src/app/modules/*/*.constant.ts (Filterable/Searchable
// fields) and src/app/constant/index.ts (OPTIONS).
export interface ListParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  searchTerm?: string;
}

export interface BrandListParams extends ListParams {
  isActive?: boolean;
}

export interface CategoryListParams extends ListParams {
  isActive?: boolean;
}

export type BadgeListParams = ListParams;

export interface ProductListParams extends ListParams {
  brandId?: string;
  categoryId?: string;
  badgeId?: string;
  genderTag?: Gender;
  productType?: ProductType;
  isActive?: boolean;
  priceMin?: number;
  priceMax?: number;
}
