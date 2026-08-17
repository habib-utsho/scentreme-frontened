import Link from "next/link";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPage: number;
  buildHref: (page: number) => string;
  className?: string;
}

function getPageWindow(page: number, totalPage: number): (number | "ellipsis")[] {
  const pages = new Set<number>([1, totalPage, page, page - 1, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPage).sort((a, b) => a - b);

  const result: (number | "ellipsis")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - (sorted[i - 1] as number) > 1) {
      result.push("ellipsis");
    }
    result.push(p);
  });
  return result;
}

export function Pagination({ page, totalPage, buildHref, className }: PaginationProps) {
  if (totalPage <= 1) return null;

  const pageWindow = getPageWindow(page, totalPage);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-1.5", className)}
    >
      <Button
        variant="outline"
        size="icon"
        disabled={page <= 1}
        aria-label="Previous page"
        render={page <= 1 ? undefined : <Link href={buildHref(page - 1)} />}
      >
        <ChevronLeft className="size-4" />
      </Button>

      {pageWindow.map((entry, i) =>
        entry === "ellipsis" ? (
          <span
            key={`ellipsis-${i}`}
            className="text-muted-foreground flex size-8 items-center justify-center"
            aria-hidden="true"
          >
            <MoreHorizontal className="size-4" />
          </span>
        ) : (
          <Button
            key={entry}
            variant={entry === page ? "default" : "outline"}
            size="icon"
            aria-current={entry === page ? "page" : undefined}
            aria-label={`Page ${entry}`}
            render={<Link href={buildHref(entry)} />}
          >
            {entry}
          </Button>
        ),
      )}

      <Button
        variant="outline"
        size="icon"
        disabled={page >= totalPage}
        aria-label="Next page"
        render={page >= totalPage ? undefined : <Link href={buildHref(page + 1)} />}
      >
        <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}
