"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { GENDER_LABELS, PRODUCT_SORT_OPTIONS } from "@/constants/catalog";
import { useBadges } from "@/features/catalog/hooks/use-badges";
import { useBrands } from "@/features/catalog/hooks/use-brands";
import { useCategories } from "@/features/catalog/hooks/use-categories";
import type { Gender } from "@/types/catalog.types";

const GENDER_VALUES: Gender[] = ["Male", "Female", "Other"];

const FILTER_KEYS = ["brandId", "categoryId", "genderTag", "badgeId", "sort"] as const;

function FilterFields({ onApplied }: { onApplied?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data: brandsRes } = useBrands({ isActive: true, limit: 100 });
  const { data: categoriesRes } = useCategories({ isActive: true, limit: 100 });
  const { data: badgesRes } = useBadges({ limit: 50 });

  const setParam = (key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
    onApplied?.();
  };

  const clearAll = () => {
    const params = new URLSearchParams(searchParams.toString());
    FILTER_KEYS.forEach((key) => params.delete(key));
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
    onApplied?.();
  };

  const hasActiveFilters = FILTER_KEYS.some((key) => searchParams.get(key));

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end">
      <div className="min-w-40 flex-1 space-y-1.5 lg:flex-none">
        <Label className="text-muted-foreground text-xs">Brand</Label>
        <Select
          value={searchParams.get("brandId") ?? "all"}
          onValueChange={(v) => setParam("brandId", v && v !== "all" ? v : undefined)}
        >
          <SelectTrigger className="w-full lg:w-44">
            <SelectValue placeholder="All brands" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All brands</SelectItem>
            {brandsRes?.data.map((brand) => (
              <SelectItem key={brand.id} value={brand.id}>
                {brand.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-40 flex-1 space-y-1.5 lg:flex-none">
        <Label className="text-muted-foreground text-xs">Category</Label>
        <Select
          value={searchParams.get("categoryId") ?? "all"}
          onValueChange={(v) => setParam("categoryId", v && v !== "all" ? v : undefined)}
        >
          <SelectTrigger className="w-full lg:w-44">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categoriesRes?.data.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-40 flex-1 space-y-1.5 lg:flex-none">
        <Label className="text-muted-foreground text-xs">Gender</Label>
        <Select
          value={searchParams.get("genderTag") ?? "all"}
          onValueChange={(v) => setParam("genderTag", v && v !== "all" ? v : undefined)}
        >
          <SelectTrigger className="w-full lg:w-40">
            <SelectValue placeholder="Everyone" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Everyone</SelectItem>
            {GENDER_VALUES.map((gender) => (
              <SelectItem key={gender} value={gender}>
                {GENDER_LABELS[gender]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {badgesRes && badgesRes.data.length > 0 && (
        <div className="min-w-40 flex-1 space-y-1.5 lg:flex-none">
          <Label className="text-muted-foreground text-xs">Highlight</Label>
          <Select
            value={searchParams.get("badgeId") ?? "all"}
            onValueChange={(v) => setParam("badgeId", v && v !== "all" ? v : undefined)}
          >
            <SelectTrigger className="w-full lg:w-44">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {badgesRes.data.map((badge) => (
                <SelectItem key={badge.id} value={badge.id}>
                  {badge.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="min-w-40 flex-1 space-y-1.5 lg:flex-none">
        <Label className="text-muted-foreground text-xs">Sort by</Label>
        <Select
          value={searchParams.get("sort") ?? PRODUCT_SORT_OPTIONS[0].value}
          onValueChange={(v) => setParam("sort", v ?? undefined)}
        >
          <SelectTrigger className="w-full lg:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRODUCT_SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearAll} className="lg:mb-0.5">
          <X className="size-3.5" />
          Clear filters
        </Button>
      )}
    </div>
  );
}

export function ProductFilters() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="hidden lg:block">
        <FilterFields />
      </div>

      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button variant="outline" size="sm" />}>
            <SlidersHorizontal className="size-3.5" />
            Filters
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filter & sort</SheetTitle>
            </SheetHeader>
            <div className="px-4 pb-6">
              <FilterFields onApplied={() => setOpen(false)} />
            </div>
            <SheetClose render={<Button variant="outline" className="mx-4 mb-4" />}>
              Close
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
