import Link from "next/link";
import React, { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { getAllProducts } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "All Products — Fine Fragrances, Linen Shirts, Wallets & Bags | AMBRÉ",
  description:
    "Browse the complete AMBRÉ catalogue: Extrait de Parfum, 60 LEA pure linen shirts, full-grain leather wallets, and artisan woven totes. Free shipping & 1-year warranty.",
  path: "/products",
  image: "/images/hero-flagship.jpg",
});

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "All Products", path: "/products" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-sm">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <nav
            aria-label="Breadcrumb"
            className="mb-gutter-md flex items-center gap-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted"
          >
            <Link href="/" className="hover:text-light-on-surface">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">All Products</span>
          </nav>

          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
            AMBRÉ Complete Catalogue
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface mb-gutter-sm">
            The Everyday Luxury Collection
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted max-w-2xl">
            Fine French perfume oils, 60 LEA pure linen shirts, full-grain leather wallets, and artisan woven jacquard totes. Every eligible piece carries a complimentary 1-year warranty.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg py-section-md font-body text-body-md text-light-on-surface-muted">
            Loading collection...
          </div>
        }
      >
        <ProductCatalogClient products={products} />
      </Suspense>
    </main>
  );
}
