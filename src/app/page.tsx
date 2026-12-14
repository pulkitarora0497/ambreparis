import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Compass, ShieldCheck, Tag, Truck } from "lucide-react";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { ViewListTracker } from "@/components/ViewListTracker";
import { getBestSellers } from "@/data/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AMBRÉ: The Art of Everyday Luxury",
  description:
    "Designed in Paris. Fine French perfume oils, 60 LEA pure linen shirts, slim full-grain leather wallets, and artisan woven totes crafted for daily rituals.",
  path: "/",
  image: "/images/hero-flagship.jpg",
});

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-flagship.jpg",
    alt: "AMBRÉ PARIS flagship collection featuring fine fragrance, 60 LEA linen shirt, cognac leather wallet, and woven tote",
  },
  {
    src: "/images/hero-perfumes.jpg",
    alt: "AMBRÉ PARIS Extrait de Parfum lineup",
  },
  {
    src: "/images/hero-linen.jpg",
    alt: "AMBRÉ unisex 60 LEA pure linen showcase",
  },
  {
    src: "/images/hero-leather.jpg",
    alt: "AMBRÉ full-grain leather craft showcase",
  },
];

const COLLECTIONS = [
  {
    title: "Perfumes",
    subtitle: "Leave a Lasting Impression.",
    href: "/collections/perfumes",
    image: "/products/perfume-millionaire.png",
    alt: "AMBRÉ Millionaire Extrait de Parfum",
  },
  {
    title: "Pure Linen Shirt",
    subtitle: "Luxury in Every Thread.",
    href: "/collections/shirts",
    image: "/products/shirt-royal-green.jpg",
    alt: "AMBRÉ Royal Green cotton-linen shirt",
  },
  {
    title: "Leather Wallets",
    subtitle: "Carry More. Feel Less.",
    href: "/collections/wallets",
    image: "/products/wallet-cognac.jpg",
    alt: "AMBRÉ slim cognac leather wallet",
  },
  {
    title: "Women's Bags",
    subtitle: "Artisan Woven Totes.",
    href: "/collections/women-bags",
    image: "/products/tote-aztec-heritage.jpg",
    alt: "AMBRÉ artisan woven jacquard women's tote bag",
  },
];

export default function HomePage() {
  const bestSellers = getBestSellers(4);

  return (
    <main className="flex-1">
      <ViewListTracker listName="Homepage Best Sellers" products={bestSellers} />

      {/* Section 1: Flagship Brand Hero Banner (16:9) */}
      <HeroCarousel
        slides={HERO_SLIDES}
        eyebrow="Designed in Paris · Everyday Luxury"
        heading="The Art of Everyday Luxury."
        description="Fine French perfume oils, 60 LEA pure linen, full-grain leather, and artisan woven totes crafted for daily rituals."
        primaryCta={{ label: "Explore Collections", href: "#collections" }}
        secondaryCta={{ label: "Our Story", href: "/our-story" }}
      />

      {/* Instant Trust Strip */}
      <section
        aria-label="AMBRÉ Trust Guarantees"
        className="bg-light-surface-secondary border-b border-light-outline"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg py-gutter-lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl">
            <div className="flex items-center md:items-start gap-gutter-sm">
              <Compass
                className="w-5 h-5 text-champagne-dark shrink-0 md:mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                  Designed in Paris
                </p>
                <p className="hidden md:block font-body text-body-sm text-warm-grey">Timeless</p>
              </div>
            </div>
            <div className="flex items-center md:items-start gap-gutter-sm">
              <ShieldCheck
                className="w-5 h-5 text-champagne-dark shrink-0 md:mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                  1-Year Free Warranty
                </p>
                <p className="hidden md:block font-body text-body-sm text-warm-grey">
                  Complimentary replacement cover
                </p>
              </div>
            </div>
            <div className="flex items-center md:items-start gap-gutter-sm">
              <Tag
                className="w-5 h-5 text-champagne-dark shrink-0 md:mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                  Direct Atelier Value
                </p>
                <p className="hidden md:block font-body text-body-sm text-warm-grey">
                  No traditional retail markups
                </p>
              </div>
            </div>
            <div className="flex items-center md:items-start gap-gutter-sm">
              <Truck
                className="w-5 h-5 text-champagne-dark shrink-0 md:mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-label-md uppercase tracking-wider text-light-on-surface">
                  24-48 Hr Dispatch
                </p>
                <p className="hidden md:block font-body text-body-sm text-warm-grey">
                  Easy WhatsApp checkout &amp; returns
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Shop by Collection */}
      <section id="collections" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-light-on-surface-muted block mb-gutter-sm">
                Curated Collections
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Shop by Collection
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted max-w-md">
              Explore each dedicated collection, crafted for daily rituals and effortless comfort.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.href}
                href={col.href}
                className="group flex flex-col justify-between bg-light-surface border border-light-outline sm:border-0 p-gutter-sm sm:p-0"
              >
                <div>
                  <div className="relative overflow-hidden bg-light-surface-secondary aspect-square mb-gutter-md">
                    <Image
                      src={col.image}
                      alt={col.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="font-headline text-title-md sm:text-headline-md text-light-on-surface mb-gutter-xs">
                    {col.title}
                  </h3>
                  <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-muted mb-gutter-md">
                    {col.subtitle}
                  </p>
                </div>
                <span className="font-label text-label-sm sm:text-label-md uppercase tracking-widest text-light-on-surface border-b border-light-primary self-start pb-gutter-xs group-hover:border-champagne transition-colors duration-state-change">
                  Shop Now
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose AMBRÉ */}
      <section className="bg-light-surface-secondary border-y border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="mb-gutter-lg lg:mb-gutter-xl">
            <span className="font-label text-label-sm md:text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              The AMBRÉ Standard
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] md:text-headline-lg text-light-on-surface">
              Why Choose AMBRÉ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg lg:gap-gutter-xl">
            {[
              {
                num: "01",
                title: "Designed in Paris",
                body: "Every piece is conceived in Paris with clean proportions, unisex versatility, and understated refinement.",
              },
              {
                num: "02",
                title: "Honest Direct Value",
                body: "By delivering directly from our workshop to you, we eliminate middlemen and traditional luxury markups.",
              },
              {
                num: "03",
                title: "Provenance & Rigor",
                body: "Small-batch production, inspected stitching, and responsibly sourced materials made for daily longevity.",
              },
              {
                num: "04",
                title: "1-Year Free Warranty",
                body: "Every eligible order is backed by our 1-year warranty with complimentary replacement for covered defects.",
              },
            ].map((pillar) => (
              <div key={pillar.num} className="border-t border-outline-strong pt-gutter-md lg:pt-gutter-lg">
                <div className="flex items-baseline gap-2 mb-gutter-xs">
                  <span className="w-6 shrink-0 font-label text-label-sm tracking-widest text-champagne-dark tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="font-headline text-[20px] leading-[26px] lg:text-headline-sm text-light-on-surface">
                    {pillar.title}
                  </h3>
                </div>
                <p className="pl-8 font-body text-body-sm text-light-on-surface-muted leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Best Sellers */}
      <section className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-light-on-surface-muted block mb-gutter-sm">
                Curated Essentials
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Best Sellers
              </h2>
            </div>
            <Link
              href="/products"
              className="font-label text-label-md uppercase tracking-widest text-light-on-surface border-b border-light-primary pb-gutter-xs self-start sm:self-auto hover:border-champagne transition-colors duration-state-change"
            >
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listName="Homepage Best Sellers"
                ctaLabel="Quick Add"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: The AMBRÉ Promise */}
      <section className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden aspect-[16/10] bg-light-surface-container">
                <Image
                  src="/images/atelier-craftsmen.jpg"
                  alt="Indian and French master craftsmen standing together in the AMBRÉ Paris atelier"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-gutter-xl flex flex-col items-start gap-gutter-md">
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark">
                The AMBRÉ Promise
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Luxury Should Be Lived In.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-muted max-w-prose">
                We believe fine craftsmanship belongs in your daily routine, not saved only for rare occasions. Every AMBRÉ piece is designed for real everyday wear, comfort, and quiet confidence.
              </p>
              <Link
                href="/our-story"
                className="mt-gutter-xs font-label text-label-md uppercase tracking-widest text-light-on-surface border-b border-light-primary pb-gutter-xs hover:border-champagne transition-colors duration-state-change"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Warranty & Assurance */}
      <section className="bg-light-surface border-y border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              ONE YEAR. COMPLETE PEACE OF MIND.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted">
              Every eligible AMBRÉ purchase comes with a complimentary 1-year warranty and free replacement if a covered manufacturing issue occurs, subject to warranty terms.
            </p>
            <Link
              href="/our-story#warranty"
              className="mt-gutter-sm inline-flex items-center justify-center bg-transparent text-light-on-surface border border-light-primary px-gutter-xl py-gutter-md uppercase tracking-widest transition-colors duration-state-change hover:bg-light-surface-secondary font-label text-label-lg"
            >
              View Warranty Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
