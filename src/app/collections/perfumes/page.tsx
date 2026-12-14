import Link from "next/link";
import React from "react";
import { Plus } from "lucide-react";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ViewListTracker } from "@/components/ViewListTracker";
import { getProductsByCategory } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Perfumes — Extrait de Parfum Collection | AMBRÉ",
  description:
    "Explore AMBRÉ PARIS Extrait de Parfum crafted with fine French perfume oils: Summer Oud, Sweetheart, Ice, and Millionaire. 100 ml with 1-year warranty.",
  path: "/collections/perfumes",
  image: "/images/hero-perfumes.jpg",
});

const PERFUME_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-perfumes.jpg",
    alt: "AMBRÉ PARIS Extrait de Parfum collection featuring Summer Oud, Sweetheart, Ice, and Millionaire",
  },
  {
    src: "/images/perfume-hero-duo.jpg",
    alt: "AMBRÉ PARIS Summer Oud and Millionaire Extrait de Parfum",
  },
  {
    src: "/products/perfume-ice-studio.jpg",
    alt: "AMBRÉ Ice Extrait de Parfum",
  },
  {
    src: "/products/perfume-sweetheart.jpg",
    alt: "AMBRÉ Sweetheart Extrait de Parfum",
  },
];

export default function PerfumesCollectionPage() {
  const perfumes = getProductsByCategory("perfumes");

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Perfumes", path: "/collections/perfumes" },
        ])}
      />
      <ViewListTracker
        listName="Perfumes Collection"
        products={perfumes}
        categoryName="Perfumes"
      />

      <HeroCarousel
        slides={PERFUME_HERO_SLIDES}
        eyebrow="Extrait de Parfum · Paris"
        heading="Finest French Perfume Oils."
        headingAs="h1"
        description="Four signature profiles composed for day-to-night longevity and understated presence."
        primaryCta={{ label: "Explore Fragrances", href: "#perfume-grid" }}
      />

      {/* Perfume Product Grid */}
      <section id="perfume-grid" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline pb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                Explore All Four Fragrances
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                The Perfume Collection
              </h2>
            </div>
            <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface tabular-nums">
              {perfumes.length} Editions
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {perfumes.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listName="Perfumes Collection"
                showCategoryBadge={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why AMBRÉ Fragrances */}
      <section className="bg-light-surface-secondary border-y border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
              Crafted for Presence
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Why AMBRÉ Fragrances
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <div className="border-t border-outline-strong pt-gutter-lg">
              <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-sm">
                Extended Wear Profile
              </h3>
              <p className="font-body text-body-md text-light-on-surface-muted">
                High-concentration Extrait de Parfum formulated for lasting presence from morning meetings through late evenings.
              </p>
            </div>
            <div className="border-t border-outline-strong pt-gutter-lg">
              <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-sm">
                Fine French Perfume Oils
              </h3>
              <p className="font-body text-body-md text-light-on-surface-muted">
                Crafted with fine French perfume oils balanced for smooth projection without harsh alcohol openings.
              </p>
            </div>
            <div className="border-t border-outline-strong pt-gutter-lg">
              <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-sm">
                Leave a Lasting Impression
              </h3>
              <p className="font-body text-body-md text-light-on-surface-muted">
                Designed as an understated personal signature that invites compliments naturally.
              </p>
            </div>
            <div className="border-t border-outline-strong pt-gutter-lg">
              <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-sm">
                A Scent for Every Occasion
              </h3>
              <p className="font-body text-body-md text-light-on-surface-muted">
                Four distinct profiles tailored for workdays, evenings, celebrations, and everyday wear.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fragrance Discovery Guide */}
      <section className="bg-light-surface py-section-md lg:py-section-lg border-b border-light-outline">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-5">
              <span className="font-label text-label-md uppercase tracking-widest text-light-on-surface-muted block mb-gutter-sm">
                Fragrance Discovery Guide
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-md">
                How to Choose Your Signature Scent
              </h2>
              <p className="font-body text-body-md text-light-on-surface-muted">
                Select a profile that matches your daily rhythm: fresh daytime clarity, warm woody depth for evenings, or refined amber for celebrations.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <div className="border border-light-outline p-gutter-lg bg-light-surface-secondary">
                <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                  Daytime &amp; Work
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  <Link href="/products/ice-extrait-de-parfum" className="hover:text-champagne-dark">
                    Ice
                  </Link>{" "}
                  &amp;{" "}
                  <Link href="/products/sweetheart-extrait-de-parfum" className="hover:text-champagne-dark">
                    Sweetheart
                  </Link>
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Crisp citrus, aquatic bergamot, and soft floral radiance suited for daily and warm-weather wear.
                </p>
              </div>
              <div className="border border-light-outline p-gutter-lg bg-light-surface-secondary">
                <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                  Evenings &amp; Celebrations
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  <Link href="/products/summer-oud-extrait-de-parfum" className="hover:text-champagne-dark">
                    Summer Oud
                  </Link>{" "}
                  &amp;{" "}
                  <Link href="/products/millionaire-extrait-de-parfum" className="hover:text-champagne-dark">
                    Millionaire
                  </Link>
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Warm saffron, oud, and golden ambergris crafted for dinner and evening presence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perfume FAQs */}
      <section className="bg-light-surface-secondary py-section-md">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-3xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-xl">
              Perfume FAQs
            </h2>
            <div className="border-t border-light-outline">
              <details className="group border-b border-light-outline" open>
                <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    How should I store my AMBRÉ fragrance?
                  </span>
                  <Plus className="w-5 h-5 group-open:rotate-45 transition-transform duration-state-change" strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <div className="pb-gutter-lg">
                  <p className="font-body text-body-md text-light-on-surface-muted">
                    Keep the bottle in a cool, dry place away from direct sunlight to preserve the integrity of the fragrance oils.
                  </p>
                </div>
              </details>
              <details className="group border-b border-light-outline">
                <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Are AMBRÉ perfumes covered under the 1-year warranty?
                  </span>
                  <Plus className="w-5 h-5 group-open:rotate-45 transition-transform duration-state-change" strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <div className="pb-gutter-lg">
                  <p className="font-body text-body-md text-light-on-surface-muted">
                    Eligible manufacturing defects such as faulty atomizers or leakage on arrival are covered under our{" "}
                    <Link href="/our-story#warranty" className="underline text-light-on-surface">
                      1-year warranty policy
                    </Link>
                    .
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
