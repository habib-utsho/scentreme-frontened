import { Skeleton } from "@/components/ui/skeleton";

export function BrandCardSkeleton() {
  return (
    <div className="border-border/60 flex flex-col items-center gap-4 rounded-2xl border p-8">
      <Skeleton className="size-16 rounded-full" />
      <Skeleton className="h-4 w-24" />
    </div>
  );
}
