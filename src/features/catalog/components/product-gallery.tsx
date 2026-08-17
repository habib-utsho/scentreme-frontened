"use client";

import Image from "next/image";
import { useState } from "react";

import { ProductImagePlaceholder } from "@/features/catalog/components/product-image-placeholder";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/catalog.types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const sorted = [...images].sort((a, b) => {
    if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = sorted[activeIndex];

  return (
    <div className="flex flex-col gap-3 sm:flex-row-reverse">
      <div className="bg-muted relative aspect-square flex-1 overflow-hidden rounded-2xl">
        {activeImage ? (
          <Image
            key={activeImage.id}
            src={activeImage.url}
            alt={activeImage.altText || productName}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        ) : (
          <ProductImagePlaceholder name={productName} />
        )}
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-2 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
          {sorted.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Show image ${i + 1} of ${sorted.length}`}
              aria-current={i === activeIndex}
              className={cn(
                "bg-muted relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg ring-offset-2 transition-all sm:w-full",
                i === activeIndex ? "ring-ring ring-2" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={image.url}
                alt={image.altText || `${productName} thumbnail ${i + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
