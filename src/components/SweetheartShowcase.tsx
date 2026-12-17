"use client";

import Image from "next/image";
import React from "react";
import { Check, Lock, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { calculateDiscountPercent, formatINR } from "@/lib/format";
import type { Product } from "@/types/product";

interface SweetheartShowcaseProps {
  product: Product;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

const IDENTITY_GUARANTEE_CARDS = [
  {
    src: "/products/perfume-sweetheart-pour-femme.jpg",
    alt: "AMBRÉ PARIS Sweetheart Pour Femme 100ml Extrait de Parfum",
    eyebrow: "Pour Femme",
    title: "Soft & Effortlessly Feminine",
    description:
      "Delicate blush Extrait de Parfum composed with fine French perfume oils for graceful day-to-night presence.",
  },
  {
    src: "/products/perfume-sweetheart-for-you.jpg",
    alt: "Sweetheart is for you if you want a romantic, confident, day-to-night floral and warm musk fragrance",
    eyebrow: "Crafted for Your Mood",
    title: "Sweetheart Is For You If You Say…",
    description:
      "Blends luminous floral sweetness with warm, comforting dry-down notes that feel romantic, confident, and unmistakable.",
  },
  {
    src: "/products/perfume-sweetheart-guarantees.jpg",
    alt: "Free shipping on all orders, COD available, and 7-day return guarantee",
    eyebrow: "Risk-Free Ordering",
    title: "Free Shipping, COD & 7-Day Returns",
    description:
      "Delivered free across India with Cash on Delivery at your doorstep, 7-day replacement, and a 1-year warranty.",
  },
] as const;

const EVERYDAY_CARRY_CARDS = [
  {
    src: "/products/perfume-sweetheart-model-portrait.jpg",
    alt: "Woman smiling while holding AMBRÉ Sweetheart 100ml perfume bottle",
    objectPosition: "object-top",
    eyebrow: "Rich Opening",
    title: "Addictive & Approachable",
    description:
      "Bitter almond and roasted coffee create a sweet, nutty opening before softening into creamy white florals.",
  },
  {
    src: "/products/perfume-sweetheart-bag-fit.jpg",
    alt: "AMBRÉ Sweetheart 100ml bottle sliding neatly into a structured crossbody bag",
    objectPosition: "object-center",
    eyebrow: "Purse-Ready 100 ml",
    title: "Fits Your Daily Crossbody",
    description:
      "Slim architectural glass flacon packs cleanly into everyday handbags and travel slings.",
  },
  {
    src: "/products/perfume-sweetheart-flatlay.jpg",
    alt: "AMBRÉ Sweetheart 100ml bottle styled with sunglasses and everyday handbag",
    objectPosition: "object-center",
    eyebrow: "Daily Ritual",
    title: "Dressing Table to Brunch",
    description:
      "Weighted clear glass and fine-mist atomizer built for effortless daily spritzing.",
  },
  {
    src: "/products/perfume-sweetheart-model-mirror.jpg",
    alt: "Woman in black dress holding AMBRÉ Sweetheart Extrait de Parfum bottle",
    objectPosition: "object-top",
    eyebrow: "Evening Transition",
    title: "Made for Date Nights Too",
    description:
      "Smoothly transitions from sunlit afternoons into warm, inviting evening wear.",
  },
] as const;

export function SweetheartShowcase({
  product,
  onAddToCart,
  onBuyNow,
}: SweetheartShowcaseProps) {
  const isInStock = product.availability === "in_stock";
  const discount = calculateDiscountPercent(product.price, product.mrp);

  return (
    <>
      {/* Section 1: Pour Femme Identity & Risk-Free Ordering */}
      <section
        aria-label="Sweetheart Signature and Guarantees"
        className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              Extrait de Parfum · Pour Femme
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Romantic, Soft &amp; Risk-Free to Try
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Fine French perfume oils paired with complimentary Pan-India shipping, Cash on Delivery, and easy 7-day returns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {IDENTITY_GUARANTEE_CARDS.map((card) => (
              <article
                key={card.src}
                className="bg-light-surface border border-light-outline flex flex-col justify-between"
              >
                <div className="relative w-full aspect-square bg-pure-white overflow-hidden border-b border-light-outline">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-gutter-lg flex-1 flex flex-col justify-center gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark">
                    {card.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Everyday Style & Handbag Scale */}
      <section
        aria-label="Everyday Carry and Lifestyle"
        className="bg-light-surface border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              In Real Life · 100 ml Scale
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              From Morning Plans to Evening Dinners
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              See how the 100 ml Sweetheart flacon fits in hand, inside your everyday sling bag, and across every moment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {EVERYDAY_CARRY_CARDS.map((card) => (
              <article
                key={card.src}
                className="bg-light-surface-secondary border border-light-outline flex flex-col justify-between"
              >
                <div className="relative w-full aspect-square bg-light-surface overflow-hidden border-b border-light-outline">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`object-cover ${card.objectPosition}`}
                  />
                </div>
                <div className="p-gutter-md flex-1 flex flex-col justify-center gap-gutter-xs">
                  <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                    {card.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Botanical Bloom Portraits & Direct Conversion Card */}
      <section
        aria-label="Botanical Details and Purchase Summary"
        className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              Jasmine Sambac · Tuberose · Tonka Bean
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Creamy White Florals &amp; Warm Cocoa
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Full-size 100 ml / 3.4 fl oz Extrait de Parfum balancing lush jasmine sambac and tuberose with rich tonka bean and cocoa.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Left 4 Cols: 9:16 Floral Bouquet Portrait */}
            <div className="lg:col-span-4 flex flex-col bg-light-surface border border-light-outline">
              <div className="relative w-full aspect-[9/16] bg-light-surface-container overflow-hidden">
                <Image
                  src="/products/perfume-sweetheart-flowers.jpg"
                  alt="AMBRÉ PARIS Sweetheart 100ml bottle beside fresh pink, white, and yellow flowers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="px-gutter-md py-3 border-t border-light-outline flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                  White Floral Heart
                </span>
                <span className="font-body text-body-sm text-light-on-surface-muted">
                  Jasmine Sambac &amp; Tuberose
                </span>
              </div>
            </div>

            {/* Middle 4 Cols: 9:16 In-Hand Detail Portrait */}
            <div className="lg:col-span-4 flex flex-col bg-light-surface border border-light-outline">
              <div className="relative w-full aspect-[9/16] bg-light-surface-container overflow-hidden">
                <Image
                  src="/products/perfume-sweetheart-hands-closeup.jpg"
                  alt="Close-up of hands holding AMBRÉ PARIS Sweetheart 100ml glass bottle"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="px-gutter-md py-3 border-t border-light-outline flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                  100 ml / 3.4 fl oz
                </span>
                <span className="font-body text-body-sm text-light-on-surface-muted">
                  Heavy Glass Flacon
                </span>
              </div>
            </div>

            {/* Right 4 Cols: Outdoor Model Square + Flush Conversion Card */}
            <div className="lg:col-span-4 flex flex-col gap-gutter-lg justify-between">
              <div className="bg-light-surface border border-light-outline flex flex-col">
                <div className="relative w-full aspect-square bg-light-surface-secondary overflow-hidden border-b border-light-outline">
                  <Image
                    src="/products/perfume-sweetheart-outdoor-model.jpg"
                    alt="Woman outdoors holding AMBRÉ Sweetheart 100ml bottle in natural garden light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                    Day-to-Night Wear
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">
                    Fine Mist Atomizer
                  </span>
                </div>
              </div>

              <div className="flex-1 bg-light-surface border border-light-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="border-b border-light-outline pb-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-1">
                    Dispatched in 24–48 Hours
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Sweetheart · 100 ml
                    </h3>
                    <div className="flex items-baseline gap-gutter-sm tabular-nums">
                      <span className="font-title text-title-lg text-light-on-surface">
                        {formatINR(product.price)}
                      </span>
                      {product.mrp > product.price && (
                        <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                          {formatINR(product.mrp)}
                        </span>
                      )}
                      {discount > 0 && (
                        <span className="font-label text-[11px] leading-4 uppercase tracking-wider text-champagne-dark">
                          Save {discount}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <Check className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Fine French Perfume Oils · Extrait</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <Truck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Free Shipping &amp; COD Available</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <RefreshCw className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>7-Day Easy Return Guarantee</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>1-Year Complimentary Warranty</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm pt-1">
                  <button
                    type="button"
                    disabled={!isInStock}
                    onClick={onAddToCart}
                    className="w-full min-h-[48px] flex items-center justify-center bg-light-primary text-light-on-primary py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors duration-state-change disabled:opacity-50"
                  >
                    {isInStock ? "ADD TO CART" : "OUT OF STOCK"}
                  </button>
                  <button
                    type="button"
                    disabled={!isInStock}
                    onClick={onBuyNow}
                    className="w-full min-h-[48px] flex items-center justify-center gap-1.5 bg-transparent text-light-on-surface border border-light-primary py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-light-surface-secondary transition-colors duration-state-change disabled:opacity-50"
                  >
                    <Lock className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>BUY NOW</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
