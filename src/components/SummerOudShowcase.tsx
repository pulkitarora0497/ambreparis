"use client";

import Image from "next/image";
import React from "react";
import { Check, Lock, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { calculateDiscountPercent, formatINR } from "@/lib/format";
import type { Product } from "@/types/product";

interface SummerOudShowcaseProps {
  product: Product;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

const PERFORMANCE_CARDS = [
  {
    src: "/products/perfume-summer-oud-why-yours.jpg",
    alt: "Why Make It Yours — 30% Perfume Oil Concentration with Premium French Oils for Parisian depth and elegance",
    bgClass: "bg-light-surface-secondary",
    eyebrow: "30% Extrait Concentration",
    title: "Parisian Depth & All-Day Trail",
    description:
      "Formulated at 30% French perfume oil concentration — fresh yet undeniably intense from morning wear through evening plans.",
  },
  {
    src: "/products/perfume-summer-oud-indian-weather.jpg",
    alt: "AMBRÉ Summer Oud Made for Indian Weather — Stay Cool, Stay Fresh, Perfect for Every Season",
    bgClass: "bg-pure-white",
    eyebrow: "Climate-Balanced Oud",
    title: "Made for Indian Weather",
    description:
      "Designed to stay crisp, airy, and refreshing across warm summers, humid monsoons, and cool evenings — suited for every season.",
  },
] as const;

export function SummerOudShowcase({
  product,
  onAddToCart,
  onBuyNow,
}: SummerOudShowcaseProps) {
  const isInStock = product.availability === "in_stock";
  const discount = calculateDiscountPercent(product.price, product.mrp);

  return (
    <>
      {/* Section 1: 30% Concentration & Indian-Weather Versatility */}
      <section
        aria-label="Summer Oud Concentration and Weather Performance"
        className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              30% French Perfume Oils · All-Season Oud
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Fresh Presence Crafted for Indian Weather
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Unlike heavy winter-only ouds, Summer Oud opens with crisp bergamot, lemon, and saffron over white rose, jasmine, and soft oud before settling into warm white musk, sandalwood, amber, and vanilla.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {PERFORMANCE_CARDS.map((card) => (
              <article
                key={card.src}
                className="bg-light-surface border border-light-outline flex flex-col justify-between"
              >
                <div className={`relative w-full aspect-square ${card.bgClass} overflow-hidden border-b border-light-outline`}>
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

      {/* Section 2: Lifestyle Scale & Direct Conversion Panel */}
      <section
        aria-label="In-Hand Scale and Purchase Summary"
        className="bg-light-surface border-t border-light-outline py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              Real-World Scale &amp; Presence
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              Subtle Intrigue, Day to Night
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              Full-size 100 ml / 3.4 fl oz Extrait de Parfum in heavy architectural glass with a fine mist atomizer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Left 8 Cols: 2 Balanced 1:1 Lifestyle Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
              <div className="bg-light-surface-secondary border border-light-outline flex flex-col">
                <div className="relative w-full aspect-square bg-light-surface overflow-hidden border-b border-light-outline">
                  <Image
                    src="/products/perfume-summer-oud-model-portrait.jpg"
                    alt="Woman holding AMBRÉ PARIS Summer Oud 100ml bottle near jawline"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                    Unisex Signature
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">
                    Every Season
                  </span>
                </div>
              </div>

              <div className="bg-light-surface-secondary border border-light-outline flex flex-col">
                <div className="relative w-full aspect-square bg-light-surface overflow-hidden border-b border-light-outline">
                  <Image
                    src="/products/perfume-summer-oud-model-collarbone.jpg"
                    alt="Close-up of AMBRÉ PARIS Summer Oud 100ml glass flacon held horizontally"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-[11px] leading-4 uppercase tracking-widest text-champagne-dark">
                    100 ml / 3.4 fl oz
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">
                    Heavy Glass Flacon
                  </span>
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Flush CRO Conversion Card */}
            <div className="lg:col-span-4 bg-light-surface-secondary border border-light-outline p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="border-b border-light-outline pb-gutter-md">
                <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-1">
                  Bestseller · Ships in 24–48 Hours
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  Summer Oud · 100 ml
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

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <Check className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>30% Fine French Perfume Oils</span>
                </div>
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <Check className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Made for All-Season Indian Weather</span>
                </div>
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <Truck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Free Shipping &amp; COD Available</span>
                </div>
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <RefreshCw className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>7-Day Easy Replacement</span>
                </div>
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface">
                  <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>1-Year Complimentary Warranty</span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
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
                  className="w-full min-h-[48px] flex items-center justify-center gap-1.5 bg-light-surface text-light-on-surface border border-light-primary py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-light-surface-container transition-colors duration-state-change disabled:opacity-50"
                >
                  <Lock className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>BUY NOW</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
