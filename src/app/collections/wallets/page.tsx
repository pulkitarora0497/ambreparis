import Image from "next/image";
import React from "react";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ViewListTracker } from "@/components/ViewListTracker";
import { getProductsByCategory } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Leather Wallets — Slim Full-Grain Bifolds | AMBRÉ",
  description:
    "Slim full-grain leather wallets engineered for daily carry without pocket bulk. Espresso, Cognac Tan, Obsidian, and Warm Taupe with 1-year warranty.",
  path: "/collections/wallets",
  image: "/images/hero-leather.jpg",
});

const WALLET_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-leather.jpg",
    alt: "AMBRÉ slim full-grain leather wallet craft",
  },
  {
    src: "/products/wallet-cognac.jpg",
    alt: "AMBRÉ cognac leather wallet",
  },
  {
    src: "/products/wallet-open-capacity.jpg",
    alt: "AMBRÉ wallet interior capacity",
  },
  {
    src: "/products/wallet-espresso.jpg",
    alt: "AMBRÉ espresso leather bifold",
  },
];

export default function WalletsCollectionPage() {
  const wallets = getProductsByCategory("wallets");

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Leather Wallets", path: "/collections/wallets" },
        ])}
      />
      <ViewListTracker
        listName="Leather Wallets Collection"
        products={wallets}
        categoryName="Leather Wallets"
      />

      <HeroCarousel
        slides={WALLET_HERO_SLIDES}
        eyebrow="Full-Grain Craftsmanship"
        heading="Carry More. Feel Less."
        headingAs="h1"
        description="Slim-profile bifolds crafted from supple full-grain leather with burnished edges and flat note organization."
        primaryCta={{ label: "Explore Wallets", href: "#wallets-grid" }}
      />

      {/* Wallets Grid */}
      <section id="wallets-grid" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline pb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                Full-Grain Craftsmanship
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Leather Wallets
              </h2>
            </div>
            <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface tabular-nums">
              {wallets.length} Editions
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {wallets.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listName="Leather Wallets Collection"
                showCategoryBadge={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main Product Benefit & Visual Demonstration */}
      <section className="bg-light-surface-secondary border-y border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden aspect-[4/3] bg-light-surface-container mb-gutter-md">
                <Image
                  src="/products/wallet-open-capacity.jpg"
                  alt="Open slim leather wallet neatly organized with currency notes and cards"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-gutter-sm text-center">
                <div className="bg-light-surface border border-light-outline p-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface">
                    Empty
                  </span>
                </div>
                <div className="bg-light-surface border border-light-outline p-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface">
                    With Cash
                  </span>
                </div>
                <div className="bg-light-surface border border-light-outline p-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface">
                    10 Cards
                  </span>
                </div>
                <div className="bg-light-surface border border-light-outline p-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface">
                    In Pocket
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
                  Engineered for Daily Carry
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  COMPACT OUTSIDE. SURPRISINGLY SPACIOUS INSIDE.
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="border-t border-outline-strong pt-gutter-md">
                  <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                    Slim Profile
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Designed to fit comfortably inside your everyday pocket or bag without unnecessary bulk.
                  </p>
                </div>
                <div className="border-t border-outline-strong pt-gutter-md">
                  <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                    Dedicated Note Slot
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Flat currency compartment built for clean Indian Rupee note organization.
                  </p>
                </div>
                <div className="border-t border-outline-strong pt-gutter-md">
                  <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                    Multi-Card Organization
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Room for debit, credit, Aadhaar, PAN, and everyday IDs in a slim silhouette.
                  </p>
                </div>
                <div className="border-t border-outline-strong pt-gutter-md">
                  <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                    Premium Leather
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Supple full-grain leather with reinforced stitching and burnished edges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
