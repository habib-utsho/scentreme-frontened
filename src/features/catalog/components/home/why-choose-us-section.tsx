import { Gem, PackageCheck, ShieldCheck, Sparkles } from "lucide-react";

import { SectionHeader } from "@/components/shared/section-header";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Authenticity Guaranteed",
    description: "Every bottle is sourced directly from the house or an authorized distributor.",
  },
  {
    icon: Sparkles,
    title: "Decants Available",
    description: "Try before you commit - most fragrances are available in smaller pours.",
  },
  {
    icon: PackageCheck,
    title: "Careful Packaging",
    description: "Every order is wrapped and boxed to arrive exactly as it left the atelier.",
  },
  {
    icon: Gem,
    title: "Curated, Not Cluttered",
    description: "We add houses deliberately - quality over an endless, faceless catalog.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="border-border/60 border-y">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Our Promise"
          title="Why Choose Us"
          align="center"
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point) => (
            <div key={point.title} className="space-y-3 text-center sm:text-left">
              <point.icon className="mx-auto size-5 sm:mx-0" aria-hidden="true" />
              <h3 className="font-medium">{point.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
