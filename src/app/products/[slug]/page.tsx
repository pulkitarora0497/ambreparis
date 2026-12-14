import type { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/catalog";
import {
  breadcrumbJsonLd,
  buildMetadata,
  productJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildMetadata({
      title: "Product Not Found | AMBRÉ",
      description: "The requested AMBRÉ product could not be found.",
      path: `/products/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    image: product.images[0],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: product.categoryLabel, path: `/collections/${product.category}` },
    ...(product.bagStyle && product.bagStyleLabel
      ? [
          {
            name: product.bagStyleLabel,
            path: `/collections/women-bags/${product.bagStyle}`,
          },
        ]
      : []),
    { name: product.name, path: `/products/${product.slug}` },
  ];

  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <ProductDetailClient product={product} relatedProducts={related} />
    </main>
  );
}
