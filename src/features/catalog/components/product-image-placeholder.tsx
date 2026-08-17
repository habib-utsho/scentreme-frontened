import { cn } from "@/lib/utils";

// Deterministic, tasteful gradients used when a product has no uploaded
// image yet (ProductImage requires a real Cloudinary upload - see
// scentreme-server productImage.service.ts). Picked by name hash so the
// same product always renders the same placeholder.
const GRADIENTS = [
  "from-stone-200 via-stone-100 to-stone-50 dark:from-stone-800 dark:via-stone-900 dark:to-stone-950",
  "from-amber-100 via-orange-50 to-stone-50 dark:from-amber-950 dark:via-stone-900 dark:to-stone-950",
  "from-rose-100 via-stone-50 to-stone-50 dark:from-rose-950 dark:via-stone-900 dark:to-stone-950",
  "from-emerald-100 via-stone-50 to-stone-50 dark:from-emerald-950 dark:via-stone-900 dark:to-stone-950",
  "from-slate-200 via-stone-100 to-stone-50 dark:from-slate-800 dark:via-slate-900 dark:to-stone-950",
];

function hashToIndex(value: string, length: number): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) % length;
  }
  return Math.abs(hash) % length;
}

interface ProductImagePlaceholderProps {
  name: string;
  className?: string;
}

export function ProductImagePlaceholder({ name, className }: ProductImagePlaceholderProps) {
  const gradient = GRADIENTS[hashToIndex(name, GRADIENTS.length)];
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div
      className={cn(
        "flex size-full items-center justify-center bg-linear-to-br",
        gradient,
        className,
      )}
      aria-hidden="true"
    >
      <span className="text-foreground/25 font-serif text-6xl select-none">{initial}</span>
    </div>
  );
}
