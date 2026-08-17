import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailView } from "@/features/catalog/components/product-detail-view";
import { catalogServerApi } from "@/lib/api/catalog-server";
import { createQueryClient } from "@/lib/query/query-client";
import { queryKeys } from "@/lib/query/query-keys";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await catalogServerApi.getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.description ?? `${product.name} by ${product.brand.name}`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const queryClient = createQueryClient();
  const product = await queryClient.fetchQuery({
    queryKey: queryKeys.catalog.products.detail(slug),
    queryFn: () => catalogServerApi.getProductBySlug(slug),
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductDetailView slug={slug} />
      </HydrationBoundary>
    </div>
  );
}
