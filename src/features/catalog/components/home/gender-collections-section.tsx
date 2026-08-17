import Link from "next/link";

import { GENDER_LABELS } from "@/constants/catalog";
import { ROUTES } from "@/constants/routes";
import { ProductImagePlaceholder } from "@/features/catalog/components/product-image-placeholder";
import type { Gender } from "@/types/catalog.types";

const TILES: Gender[] = ["Female", "Male", "Other"];

export function GenderCollectionsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {TILES.map((gender) => (
          <Link
            key={gender}
            href={`${ROUTES.products}?genderTag=${gender}`}
            className="group focus-visible:ring-ring focus-visible:ring-offset-background relative block aspect-[3/4] overflow-hidden rounded-2xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <ProductImagePlaceholder
              name={gender}
              className="transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="font-serif text-2xl text-white">{GENDER_LABELS[gender]}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
