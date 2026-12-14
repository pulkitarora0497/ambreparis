import Image from "next/image";
import Link from "next/link";
import React from "react";
import { RefreshCw, Ruler, ShieldCheck, Truck } from "lucide-react";
import { BagStyleSwitcher } from "@/components/BagStyleSwitcher";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { JsonLd } from "@/components/JsonLd";
import { ViewListTracker } from "@/components/ViewListTracker";
import {
  BAG_STYLES_DIRECTORY,
  getProductsByCategory,
  UPCOMING_BAG_STYLES,
} from "@/data/catalog";
import { calculateDiscountPercent, formatINR } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Women's Bags — Artisan Woven Totes, Slings & Pocket Wallets | AMBRÉ",
  description:
    "Explore AMBRÉ Women's Bags: Laptop Tote (MacBook Air), Long Tote, Pocket Wallet, 3 Partition Tote, Sling Handbag, and Mini Duffle Sling in woven jacquard.",
  path: "/collections/women-bags",
  image: "/products/tote-aztec-heritage.jpg",
});

const BAGS_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/products/laptop-tote-indigo-diamond.jpg",
    alt: "AMBRÉ Laptop Tote MacBook Air Edition",
  },
  {
    src: "/products/long-tote-midnight-chevron-ikat.jpg",
    alt: "AMBRÉ Long Tote Collection",
  },
  {
    src: "/products/3pt-midnight-herringbone.jpg",
    alt: "AMBRÉ 3 Partition Tote",
  },
  {
    src: "/products/sling-royal-teal-ikat.jpg",
    alt: "AMBRÉ Sling Handbag",
  },
];

export default function WomenBagsCollectionPage() {
  const allBags = getProductsByCategory("women-bags");

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Women's Bags", path: "/collections/women-bags" },
        ])}
      />
      <ViewListTracker
        listName="Women's Bags Master Collection"
        products={allBags}
        categoryName="Women's Bags"
      />

      <HeroCarousel
        slides={BAGS_HERO_SLIDES}
        eyebrow="Women's Bags · Artisan Woven Jacquard"
        heading="Crafted for Every Carry."
        headingAs="h2"
        description="Explore every signature silhouette, from padded MacBook Air totes to structured 3-partition carryalls and compact slings."
        primaryCta={{ label: "Explore All Styles", href: "#bag-styles" }}
      />

      {/* Trust Strip */}
      <section className="bg-light-surface-secondary border-b border-light-outline">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg py-gutter-md">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <Truck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                Free Shipping
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <RefreshCw className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                7 Day Free Replacement
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                1-Year Free Warranty
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Ruler className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                Spacious Daily Carry
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Women's Bags Master Directory */}
      <section id="bag-styles" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline pb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
                Women&apos;s Bags / Master Collection
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Women&apos;s Bags
              </h1>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
              <BagStyleSwitcher currentStyle="all" />
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface shrink-0 tabular-nums">
                {BAG_STYLES_DIRECTORY.length} Active Styles
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {BAG_STYLES_DIRECTORY.map((style) => {
              const discount = calculateDiscountPercent(style.price, style.mrp);
              return (
                <article
                  key={style.slug}
                  className="group flex flex-col justify-between bg-light-surface"
                >
                  <div>
                    <Link
                      href={style.href}
                      className="block relative overflow-hidden bg-light-surface-secondary aspect-square mb-gutter-md"
                    >
                      <Image
                        src={style.image}
                        alt={style.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 33vw"
                        className="object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-[1.03]"
                      />
                    </Link>
                    <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark block mb-gutter-xs">
                      {style.editionCountLabel}
                    </span>
                    <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                      <Link href={style.href} className="hover:text-champagne-dark">
                        {style.name}
                      </Link>
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-muted mb-gutter-md">
                      {style.subtitle}
                    </p>
                  </div>

                  <footer className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline">
                    <div className="flex items-baseline justify-between gap-gutter-xs tabular-nums">
                      <div className="flex items-baseline gap-gutter-sm">
                        <span className="font-title text-title-md text-light-on-surface">
                          {formatINR(style.price)}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                          {formatINR(style.mrp)}
                        </span>
                      </div>
                      <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark">
                        Save {discount}%
                      </span>
                    </div>
                    <Link
                      href={style.href}
                      className="w-full text-center bg-light-primary text-light-on-primary py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors duration-state-change"
                    >
                      Explore Style
                    </Link>
                  </footer>
                </article>
              );
            })}
          </div>

          {/* Upcoming Atelier Styles */}
          <div className="mt-gutter-2xl pt-gutter-xl border-t border-light-outline">
            <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-lg">
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark">
                Upcoming Atelier Styles
              </span>
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted">
                3 Silhouettes In Production
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-xl">
              {UPCOMING_BAG_STYLES.map((u) => (
                <div
                  key={u.id}
                  id={u.id}
                  className="bg-light-surface-secondary border border-light-outline p-gutter-lg flex items-center justify-between gap-gutter-md"
                >
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                      {u.name}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-muted">
                      {u.description}
                    </p>
                  </div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark shrink-0">
                    Coming Soon
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
