import { BADGE_STYLES } from "@/constants/catalog";
import { cn } from "@/lib/utils";

interface BadgePillProps {
  name: string;
  className?: string;
}

export function BadgePill({ name, className }: BadgePillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.65rem] font-medium tracking-wide uppercase",
        BADGE_STYLES[name] ?? "bg-secondary text-secondary-foreground",
        className,
      )}
    >
      {name}
    </span>
  );
}
