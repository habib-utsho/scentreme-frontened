"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/shared/empty-state";
import { GENDER_LABELS, PRODUCT_TYPE_LABELS } from "@/constants/catalog";
import { ROUTES } from "@/constants/routes";
import { BadgePill } from "@/features/catalog/components/badge-pill";
import { ProductGallery } from "@/features/catalog/components/product-gallery";
import { RelatedProducts } from "@/features/catalog/components/related-products";
import { useProductBySlug } from "@/features/catalog/hooks/use-product";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils/price";
import type { ProductEdition, ProductNoteRef, ProductVariant } from "@/types/catalog.types";

const NOTE_POSITION_ORDER = ["TOP", "MIDDLE", "BASE"] as const;
const NOTE_POSITION_LABELS: Record<(typeof NOTE_POSITION_ORDER)[number], string> = {
  TOP: "Top Notes",
  MIDDLE: "Heart Notes",
  BASE: "Base Notes",
};

interface ProductDetailViewProps {
  slug: string;
}

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const { data: product, isLoading, isError } = useProductBySlug(slug);

  const [selectedEditionId, setSelectedEditionId] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);

  const editions = product?.editions ?? [];
  const activeEdition: ProductEdition | undefined =
    editions.find((e) => e.id === selectedEditionId) ?? editions[0];
  const activeVariant: ProductVariant | undefined =
    activeEdition?.variants.find((v) => v.id === selectedVariantId) ??
    activeEdition?.variants.find((v) => v.isActive) ??
    activeEdition?.variants[0];

  const notesByPosition = useMemo(() => {
    if (!product) return {} as Record<string, ProductNoteRef[]>;
    return product.notes.reduce<Record<string, ProductNoteRef[]>>((acc, note) => {
      (acc[note.position] ??= []).push(note);
      return acc;
    }, {});
  }, [product]);

  if (isLoading) {
    return (
      <div className="grid animate-pulse grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="bg-muted aspect-square rounded-2xl" />
        <div className="space-y-4">
          <div className="bg-muted h-4 w-24 rounded" />
          <div className="bg-muted h-8 w-2/3 rounded" />
          <div className="bg-muted h-6 w-32 rounded" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <EmptyState
        title="Product unavailable"
        description="We couldn't load this product right now. Please try again shortly."
      />
    );
  }

  const price = activeVariant ? Number(activeVariant.discountPrice ?? activeVariant.price) : null;
  const hasDiscount = Boolean(activeVariant?.discountPrice);
  const inStock = (activeVariant?.stock ?? 0) > 0;

  return (
    <div className="space-y-16">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-xs">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href={ROUTES.home} className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={ROUTES.products} className="hover:text-foreground">
              Fragrances
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`${ROUTES.products}?brandId=${product.brand_id}`}
                className="text-muted-foreground text-sm font-medium tracking-[0.15em] uppercase hover:underline"
              >
                {product.brand.name}
              </Link>
              <span className="text-muted-foreground text-xs">
                {GENDER_LABELS[product.genderTag]}
              </span>
            </div>
            <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">{product.name}</h1>

            {product.badges.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {product.badges.map((b) => (
                  <BadgePill key={b.badge_id} name={b.badge.name} />
                ))}
              </div>
            )}
          </div>

          <div className="flex items-baseline gap-3">
            {price !== null ? (
              <>
                <span className="text-2xl font-medium">{formatPrice(price)}</span>
                {hasDiscount && (
                  <span className="text-muted-foreground text-base line-through">
                    {formatPrice(activeVariant?.price)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-muted-foreground">Price unavailable</span>
            )}
          </div>

          {editions.length > 1 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Edition</p>
              <div className="flex flex-wrap gap-2">
                {editions.map((edition) => (
                  <Button
                    key={edition.id}
                    type="button"
                    variant={edition.id === activeEdition?.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setSelectedEditionId(edition.id);
                      setSelectedVariantId(null);
                    }}
                  >
                    {PRODUCT_TYPE_LABELS[edition.productType]}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {activeEdition && activeEdition.variants.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Size</p>
              <div className="flex flex-wrap gap-2">
                {activeEdition.variants.map((variant) => (
                  <Button
                    key={variant.id}
                    type="button"
                    variant={variant.id === activeVariant?.id ? "default" : "outline"}
                    size="sm"
                    disabled={!variant.isActive || variant.stock === 0}
                    onClick={() => setSelectedVariantId(variant.id)}
                  >
                    {Number(variant.sizeMl)}ml{variant.isDecant ? " decant" : ""}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <p
            className={cn(
              "text-sm font-medium",
              inStock ? "text-emerald-600 dark:text-emerald-400" : "text-destructive",
            )}
          >
            {inStock
              ? `In stock${activeVariant ? ` (${activeVariant.stock} left)` : ""}`
              : "Out of stock"}
          </p>

          {product.description && (
            <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
          )}

          {product.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {product.categories.map((c) => (
                <Link
                  key={c.category_id}
                  href={`${ROUTES.products}?categoryId=${c.category_id}`}
                  className="border-border/60 hover:bg-muted rounded-full border px-3 py-1 text-xs"
                >
                  {c.category.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {(product.notes.length > 0 || product.accords.length > 0) && (
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {product.notes.length > 0 && (
            <div className="space-y-5">
              <h2 className="font-serif text-xl">Fragrance Notes</h2>
              {NOTE_POSITION_ORDER.filter((position) => notesByPosition[position]?.length).map(
                (position) => (
                  <div key={position} className="space-y-1.5">
                    <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                      {NOTE_POSITION_LABELS[position]}
                    </p>
                    <p className="text-sm">
                      {notesByPosition[position]?.map((n) => n.note.name).join(", ")}
                    </p>
                  </div>
                ),
              )}
            </div>
          )}

          {product.accords.length > 0 && (
            <div className="space-y-5">
              <h2 className="font-serif text-xl">Main Accords</h2>
              <div className="space-y-3">
                {product.accords
                  .slice()
                  .sort((a, b) => (b.intensity ?? 0) - (a.intensity ?? 0))
                  .map((a) => (
                    <div key={a.accord_id} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>{a.accord.name}</span>
                      </div>
                      <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
                        <div
                          className="bg-foreground h-full rounded-full"
                          style={{ width: `${a.intensity ?? 50}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      <Separator />

      <div className="space-y-5">
        <h2 className="font-serif text-xl">Reviews</h2>
        <EmptyState
          title="Reviews are coming soon"
          description="We're putting the finishing touches on customer reviews for this product."
        />
      </div>

      <RelatedProducts brandId={product.brand_id} excludeProductId={product.id} />
    </div>
  );
}
