import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ROUTES } from "@/constants/routes";
import { ProductImagePlaceholder } from "@/features/catalog/components/product-image-placeholder";
import type { Category } from "@/types/catalog.types";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`${ROUTES.products}?categoryId=${category.id}`}
      className="group focus-visible:ring-ring focus-visible:ring-offset-background relative block aspect-[4/3] overflow-hidden rounded-2xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <ProductImagePlaceholder
        name={category.name}
        className="transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/0 to-black/0" />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
        <span className="font-serif text-lg text-white">{category.name}</span>
        <span className="flex size-8 items-center justify-center rounded-full bg-white/90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="size-4 text-black" />
        </span>
      </div>
    </Link>
  );
}
