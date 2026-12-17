"use client";

import Image from "next/image";
import React from "react";
import { Check, Lock, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { calculateDiscountPercent, formatINR } from "@/lib/format";
import type { Product } from "@/types/product";

interface MillionaireShowcaseProps {
  product: Product;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

const VALUE_CONVERSION_CARDS = [
  {
    src: "/products/perfume-millionaire-why-yours.jpg",
    alt: "Why Make It Yours — 30% Perfume Oil Concentration with Premium French Oils",
    aspectClass: "aspect-[851/905]",
    eyebrow: "30% Extrait Concentration",
    title: "Rich French Perfume Oil Depth",
    description:
      "Formulated at 30% oil concentration for a smooth, confident trail that holds from morning meetings through late evenings.",
  },
  {
    src: "/products/perfume-millionaire-benefits.jpg",
    alt: "AMBRÉ Millionaire benefits: 30% French Oil, Long-Lasting, Premium Bottle, COD Available, Easy 7 Day Returns",
    aspectClass: "aspect-square",
    eyebrow: "Risk-Free Ordering",
    title: "COD Available & 7-Day Easy Returns",
    description:
      "Every 100 ml heavy-glass flacon ships free across India with Cash on Delivery, 7-day replacement, and a 1-year warranty.",
  },
] as const;

const LONGEVITY_GUIDE_CARDS = [
  {
    src: "/products/perfume-millionaire-long-lasting.jpg",
    alt: "AMBRÉ Millionaire Extreme Long Lasting Extrait de Parfum 100ml",
    eyebrow: "All-Day Projection",
    title: "Extreme Long-Lasting Wear",
    description:
      "Balanced high-density fragrance oils settle gradually on skin and fabric without harsh alcohol openings.",
  },
  {
    src: "/products/perfume-millionaire-notes-guide.jpg",
    alt: "Millionaire is for you if you like Blood Mandarin, Peppermint, Grapefruit, Rose Absolute, Cinnamon, Leather Accord, Amber, and Indian Patchouli",
    eyebrow: "Olfactory Architecture",
    title: "Millionaire Is For You If You Like…",
    description:
      "Opens fresh and juicy with blood mandarin, peppermint, and grapefruit, warms into rose absolute and cinnamon spice, and settles into leather accord, amber, Indian patchouli, and woody notes.",
  },
] as const;

export function MillionaireShowcase({
  product,
  onAddToCart,
  onBuyNow,
}: MillionaireShowcaseProps) {
  const isInStock = product.availability === "in_stock";
  const discount = calculateDiscountPercent(product.price, product.mrp);

  return (
    <>
      {/* Section 1: 30% Concentration & Risk-Free Guarantees */}
      <section
        aria-label="Millionaire Concentration and Guarantees"
        className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              30% French Perfume Oils · 100 ml
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Why Millionaire Commands the Room
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              High-concentration Extrait de Parfum paired with risk-free Pan-India Cash on Delivery and 7-day easy returns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {VALUE_CONVERSION_CARDS.map((card) => (
              <article
                key={card.src}
                className="bg-light-surface border border-light-outline flex flex-col justify-between"
              >
                <div className={`relative w-full ${card.aspectClass} bg-light-surface overflow-hidden border-b border-light-outline`}>
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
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

      {/* Section 2: Extreme Longevity & Scent Profile Guide */}
      <section
        aria-label="Longevity and Fragrance Profile"
        className="bg-light-surface border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              Longevity &amp; Scent Guide
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Built to Last, Layer by Layer
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Know exactly how Millionaire opens, evolves, and settles on skin before you spray.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {LONGEVITY_GUIDE_CARDS.map((card) => (
              <article
                key={card.src}
                className="bg-light-surface-secondary border border-light-outline flex flex-col justify-between"
              >
                <div className="relative w-full aspect-square bg-pure-white overflow-hidden border-b border-light-outline">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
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

      {/* Section 3: Lifestyle Scale, Golden-Hour Editorial & Direct Conversion Card */}
      <section
        aria-label="In-Hand Scale and Purchase Summary"
        className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              Real-World Scale &amp; Presence
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Heavy Architectural 100 ml Flacon
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Full-size 100 ml bottle crafted in weighted clear glass for dressing-table permanence and effortless everyday grip.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Left 4 Cols: 9:16 Portrait Golden-Hour Lifestyle Shot */}
            <div className="lg:col-span-4 flex flex-col bg-light-surface border border-light-outline">
              <div className="relative w-full aspect-[9/16] bg-dark-surface overflow-hidden">
                <Image
                  src="/products/perfume-millionaire-golden-hour.jpg"
                  alt="Hands holding AMBRÉ PARIS Millionaire 100ml bottle in warm golden-hour light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="px-gutter-md py-3 border-t border-light-outline flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                  Golden Hour Edition
                </span>
                <span className="font-body text-body-sm text-light-on-surface-muted">
                  100 ml / 3.4 fl oz
                </span>
              </div>
            </div>

            {/* Right 8 Cols: 2 Lifestyle Squares + Aligned CRO Conversion Panel */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="bg-light-surface border border-light-outline flex flex-col">
                  <div className="relative w-full aspect-square bg-light-surface-secondary overflow-hidden border-b border-light-outline">
                    <Image
                      src="/products/perfume-millionaire-in-hand.jpg"
                      alt="Close-up of AMBRÉ Millionaire 100ml bottle held in hand showing full bottle scale"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-[11px] leading-4 uppercase tracking-wider text-light-on-surface">
                      True 100 ml Scale
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-muted">
                      Weighted Glass
                    </span>
                  </div>
                </div>

                <div className="bg-light-surface border border-light-outline flex flex-col">
                  <div className="relative w-full aspect-square bg-light-surface-secondary overflow-hidden border-b border-light-outline">
                    <Image
                      src="/products/perfume-millionaire-model.jpg"
                      alt="Model holding AMBRÉ Millionaire Extrait de Parfum 100ml bottle"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-[11px] leading-4 uppercase tracking-wider text-light-on-surface">
                      Unisex Signature
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-muted">
                      Day to Evening
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Conversion Summary Box */}
              <div className="flex-1 bg-light-surface border border-light-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline pb-gutter-md">
                  <div>
                    <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-1">
                      Ready to Ship Within 24–48 Hours
                    </span>
                    <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">
                      AMBRÉ Millionaire · 100 ml Extrait
                    </h3>
                  </div>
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
                      <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark">
                        Save {discount}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-sm">
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <Check className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>30% Fine French Perfume Oils</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <Truck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Free Shipping &amp; COD Available</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <RefreshCw className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Easy 7-Day Free Replacement</span>
                  </div>
                  <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                    <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>1-Year Complimentary Warranty</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    disabled={!isInStock}
                    onClick={onAddToCart}
                    className="w-full min-h-[48px] flex items-center justify-center bg-light-primary text-light-on-primary py-gutter-md px-gutter-lg font-label text-label-lg uppercase tracking-widest hover:bg-champagne-dark transition-colors duration-state-change disabled:opacity-50"
                  >
                    {isInStock ? "ADD TO CART" : "OUT OF STOCK"}
                  </button>
                  <button
                    type="button"
                    disabled={!isInStock}
                    onClick={onBuyNow}
                    className="w-full min-h-[48px] flex items-center justify-center gap-gutter-xs bg-transparent text-light-on-surface border border-light-primary py-gutter-md px-gutter-lg font-label text-label-lg uppercase tracking-widest hover:bg-light-surface-secondary transition-colors duration-state-change disabled:opacity-50"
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
