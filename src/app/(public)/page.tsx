import { BestSellersSection } from "@/features/catalog/components/home/best-sellers-section";
import { CategoriesSection } from "@/features/catalog/components/home/categories-section";
import { FeaturedBrandsSection } from "@/features/catalog/components/home/featured-brands-section";
import { GenderCollectionsSection } from "@/features/catalog/components/home/gender-collections-section";
import { HeroSection } from "@/features/catalog/components/home/hero-section";
import { NewArrivalsSection } from "@/features/catalog/components/home/new-arrivals-section";
import { WhyChooseUsSection } from "@/features/catalog/components/home/why-choose-us-section";
import { catalogServerApi } from "@/lib/api/catalog-server";

export default async function HomePage() {
  const [brandsRes, newArrivalsRes, categoriesRes, badgesRes] = await Promise.all([
    catalogServerApi.getBrands({ isActive: true, limit: 8, sortBy: "name", sortOrder: "asc" }),
    catalogServerApi.getProducts({
      isActive: true,
      sortBy: "createdAt",
      sortOrder: "desc",
      limit: 8,
    }),
    catalogServerApi.getCategories({ isActive: true, limit: 6 }),
    catalogServerApi.getBadges({ limit: 50 }),
  ]);

  const bestSellerBadge =
    badgesRes.data.find((b) => b.name.toLowerCase() === "best seller") ?? null;

  const bestSellersRes = bestSellerBadge
    ? await catalogServerApi.getProducts({
        isActive: true,
        badgeId: bestSellerBadge.id,
        limit: 8,
      })
    : null;

  const hasAnyActiveProducts = newArrivalsRes.meta !== null && newArrivalsRes.meta.total > 0;

  return (
    <>
      <HeroSection />
      <FeaturedBrandsSection brands={brandsRes.data} />
      <NewArrivalsSection products={newArrivalsRes.data} />
      <BestSellersSection
        products={bestSellersRes?.data ?? []}
        badgeId={bestSellerBadge?.id ?? null}
      />
      <CategoriesSection categories={categoriesRes.data} />
      {hasAnyActiveProducts && <GenderCollectionsSection />}
      <WhyChooseUsSection />
    </>
  );
}
