import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function HeroSection() {
  return (
    <section className="border-border/60 relative overflow-hidden border-b">
      <div className="from-muted/60 absolute inset-0 -z-10 bg-linear-to-b to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-24 sm:py-32">
        <p className="text-muted-foreground text-xs font-medium tracking-[0.25em] uppercase">
          Scentreme
        </p>
        <h1 className="max-w-2xl font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl">
          Fragrance, considered.
        </h1>
        <p className="text-muted-foreground max-w-md text-base sm:text-lg">
          A curated edit of niche and designer perfumery - full bottles, decants, and attars from
          houses that take scent seriously.
        </p>
        <Button size="lg" render={<Link href={ROUTES.products} />} className="mt-2">
          Shop the collection
        </Button>
      </div>
    </section>
  );
}
