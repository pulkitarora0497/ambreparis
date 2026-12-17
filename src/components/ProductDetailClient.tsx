"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Lock,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { MillionaireShowcase } from "@/components/MillionaireShowcase";
import { ProductCard } from "@/components/ProductCard";
import { SummerOudShowcase } from "@/components/SummerOudShowcase";
import { SweetheartShowcase } from "@/components/SweetheartShowcase";
import { useCart } from "@/context/CartContext";
import { getCraftCapacityProfile } from "@/data/craftCapacity";
import { useHorizontalCarousel } from "@/hooks/useHorizontalCarousel";
import { trackBeginCheckout, trackViewItem } from "@/lib/analytics";
import {
  calculateDiscountPercent,
  formatINR,
  isValidPinCode,
} from "@/lib/format";
import type { FragranceNotes, Product, ProductSpecs } from "@/types/product";

const PERFUME_NOTE_TIERS = [
  { key: "top", descKey: "topDescription", label: "Top Notes", role: "Opening" },
  { key: "mid", descKey: "midDescription", label: "Middle Notes", role: "Heart" },
  { key: "base", descKey: "baseDescription", label: "Base Notes", role: "Dry-Down" },
] as const;

function getFragranceNotes(specs?: ProductSpecs): FragranceNotes | null {
  if (!specs) return null;
  if (specs.fragranceNotes) return specs.fragranceNotes;
  if (!specs.notes) return null;

  const parseSegment = (pattern: RegExp): string[] => {
    const match = specs.notes?.match(pattern);
    if (!match?.[1]) return [];
    return match[1]
      .split(/\s*(?:&|,|·)\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
  };

  const top = parseSegment(/Top:\s*([^.]+)/i);
  const mid = parseSegment(/(?:Mid|Heart):\s*([^.]+)/i);
  const base = parseSegment(/Base:\s*([^.]+)/i);

  return top.length || mid.length || base.length ? { top, mid, base } : null;
}

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  const availableSizes = product.variants?.[0]?.sizes || [];
  const [selectedSize, setSelectedSize] = useState<string>(
    availableSizes.includes("M") ? "M" : availableSizes[0] || ""
  );

  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const viewedSlugRef = useRef<string | null>(null);
  const {
    activeIndex: activeImageIndex,
    trackRef: galleryRef,
    trackProps: galleryTrackProps,
    trackSnapClass: gallerySnapClass,
    scrollToIndex: scrollToImage,
    resetToStart: resetGallery,
  } = useHorizontalCarousel({ itemCount: product.images.length });

  useEffect(() => {
    resetGallery();
    setQuantity(1);
    if (viewedSlugRef.current !== product.slug) {
      viewedSlugRef.current = product.slug;
      trackViewItem(product);
    }
  }, [product, resetGallery]);

  const discount = calculateDiscountPercent(product.price, product.mrp);
  const isInStock = product.availability === "in_stock";
  const defaultVariant = product.variants?.[0];
  const isPerfume = product.category === "perfumes";
  const fragranceNotes = isPerfume ? getFragranceNotes(product.specs) : null;
  const craftCapacity = !isPerfume ? getCraftCapacityProfile(product) : null;

  const handleAddToCart = () => {
    addToCart(product, {
      quantity,
      variantId: defaultVariant?.id,
      variantLabel: defaultVariant?.label || product.shortDescription,
      size: selectedSize || undefined,
      image: product.images[0],
      openCartDrawer: true,
    });
  };

  const handleBuyNow = () => {
    const res = addToCart(product, {
      quantity,
      variantId: defaultVariant?.id,
      variantLabel: defaultVariant?.label || product.shortDescription,
      size: selectedSize || undefined,
      image: product.images[0],
      openCartDrawer: false,
    });
    if (res.ok) {
      trackBeginCheckout([
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          categoryLabel: product.categoryLabel,
          variantId: defaultVariant?.id,
          variantLabel: defaultVariant?.label || product.shortDescription,
          size: selectedSize || undefined,
          price: product.price,
          mrp: product.mrp,
          quantity,
          image: product.images[0],
          altText: product.altText,
        },
      ]);
      router.push("/checkout");
    }
  };

  const handleCheckPincode = () => {
    const trimmed = pincode.trim();
    if (!isValidPinCode(trimmed)) {
      setPincodeResult({
        ok: false,
        message: "Please enter a valid 6-digit Indian PIN code.",
      });
      return;
    }
    setPincodeResult({
      ok: true,
      message: `Delivery available to ${trimmed}. Dispatched within 24–48 business hours; typical arrival in 3–6 business days.`,
    });
  };

  const categoryPath =
    product.category === "women-bags" && product.bagStyle
      ? `/collections/women-bags/${product.bagStyle}`
      : `/collections/${product.category}`;

  return (
    <>
      <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg py-gutter-xl lg:py-section-md pb-24 md:pb-section-md">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-gutter-lg flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted"
        >
          <Link href="/" className="whitespace-nowrap hover:text-light-on-surface">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/collections/${product.category}`}
            className="whitespace-nowrap hover:text-light-on-surface"
          >
            {product.categoryLabel}
          </Link>
          {product.bagStyleLabel && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                href={categoryPath}
                className="whitespace-nowrap hover:text-light-on-surface"
              >
                {product.bagStyleLabel}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="whitespace-nowrap text-light-on-surface">
            {product.name}
          </span>
        </nav>

        {/* Product Main 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="relative aspect-square bg-light-surface-secondary overflow-hidden border border-light-outline">
              <div
                ref={galleryRef}
                role="region"
                aria-roledescription="carousel"
                aria-label={`${product.name} photo gallery`}
                {...galleryTrackProps}
                className={`flex w-full h-full overflow-x-auto no-scrollbar focus:outline-none ${gallerySnapClass}`}
              >
                {product.images.map((img, idx) => {
                  const isPortrait = img.includes("golden-hour");
                  const isModel = img.includes("-model");
                  const isWhyYours = img.includes("why-yours");
                  const imageFitClass = isPortrait
                    ? "object-contain bg-dark-surface"
                    : isModel
                    ? "object-cover object-top"
                    : isWhyYours
                    ? "object-cover object-[50%_65%]"
                    : "object-cover";

                  return (
                    <div
                      key={`${img}-${idx}`}
                      className={`relative w-full h-full shrink-0 snap-center snap-always ${
                        isPortrait ? "bg-dark-surface" : "bg-light-surface-secondary"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={
                          idx === 0
                            ? product.altText
                            : `${product.name} view ${idx + 1}`
                        }
                        fill
                        priority={idx === 0}
                        draggable={false}
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className={`${imageFitClass} select-none`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {product.images.length > 1 && (
              <div
                className={`grid ${
                  product.images.length === 8 || product.images.length === 4
                    ? "grid-cols-4"
                    : product.images.length === 6
                    ? "grid-cols-3 sm:grid-cols-6"
                    : "grid-cols-5"
                } gap-gutter-sm`}
              >
                {product.images.map((img, idx) => {
                  const active = activeImageIndex === idx;
                  const isModel = img.includes("-model");
                  return (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      aria-pressed={active}
                      onClick={() => scrollToImage(idx)}
                      className={`relative aspect-square bg-light-surface-secondary overflow-hidden border transition-colors ${
                        active
                          ? "border-light-primary"
                          : "border-light-outline hover:border-outline-strong"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        fill
                        sizes="120px"
                        className={`object-cover ${isModel ? "object-top" : ""}`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="border-b border-light-outline pb-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark">
                  {product.bagStyleLabel || product.categoryLabel}
                </span>
                <span
                  className={`font-label text-label-sm uppercase tracking-wider ${
                    isInStock ? "text-success" : "text-error"
                  }`}
                >
                  {isInStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <h1 className="font-headline text-headline-lg text-light-on-surface mb-gutter-sm">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-gutter-md tabular-nums mb-gutter-md">
                <span className="font-title text-title-lg text-light-on-surface">
                  {formatINR(product.price)}
                </span>
                {product.mrp > product.price && (
                  <span className="font-body text-body-md text-light-on-surface-muted line-through">
                    {formatINR(product.mrp)}
                  </span>
                )}
                {discount > 0 && (
                  <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark">
                    Save {discount}%
                  </span>
                )}
              </div>

              <p className="font-body text-body-md text-light-on-surface-muted">
                {product.description}
              </p>
            </div>

            {/* Variant / Size Selection */}
            {availableSizes.length > 0 ? (
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface">
                    Size ({defaultVariant?.label})
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">
                    Selected: {selectedSize}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-gutter-sm">
                  {availableSizes.map((sz) => {
                    const active = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`py-gutter-sm border font-label text-label-sm uppercase tracking-wider transition-colors ${
                          active
                            ? "bg-light-primary text-light-on-primary border-light-primary"
                            : "bg-light-surface text-light-on-surface border-outline-strong hover:border-light-primary"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              defaultVariant && (
                <div className="flex items-center justify-between border border-light-outline bg-light-surface-secondary px-gutter-md py-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted">
                    Edition
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface font-medium">
                    {defaultVariant.label}
                    {defaultVariant.subLabel ? ` · ${defaultVariant.subLabel}` : ""}
                  </span>
                </div>
              )
            )}

            {/* Quantity & Primary CTAs */}
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-outline-strong">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-light-on-surface hover:bg-light-surface-secondary"
                  >
                    <Minus className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center font-body text-body-md tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-light-on-surface hover:bg-light-surface-secondary"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  disabled={!isInStock}
                  onClick={handleAddToCart}
                  className="w-full text-center bg-light-primary text-light-on-primary py-gutter-md px-gutter-lg font-label text-label-lg uppercase tracking-widest hover:bg-champagne-dark transition-colors duration-state-change disabled:opacity-50"
                >
                  ADD TO CART
                </button>
                <button
                  type="button"
                  disabled={!isInStock}
                  onClick={handleBuyNow}
                  className="w-full text-center bg-transparent text-light-on-surface border border-light-primary py-gutter-md px-gutter-lg font-label text-label-lg uppercase tracking-widest hover:bg-light-surface-secondary transition-colors duration-state-change disabled:opacity-50"
                >
                  BUY NOW
                </button>
              </div>
            </div>

            {/* Pincode Delivery Check */}
            <div className="border border-light-outline bg-light-surface-secondary p-gutter-md flex flex-col gap-gutter-sm">
              <label
                htmlFor="pincode-input"
                className="font-label text-label-sm uppercase tracking-wider text-light-on-surface"
              >
                Check Delivery Availability
              </label>
              <div className="flex items-stretch gap-gutter-sm">
                <input
                  id="pincode-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit pincode"
                  className="flex-1 min-w-0 bg-light-surface border border-outline-strong px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCheckPincode}
                  className="border border-light-primary bg-light-surface px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change shrink-0"
                >
                  Check
                </button>
              </div>
              {pincodeResult && (
                <p
                  className={`font-body text-body-sm ${
                    pincodeResult.ok ? "text-success" : "text-error"
                  }`}
                >
                  {pincodeResult.message}
                </p>
              )}
            </div>

            {/* 4-Pillar Trust Grid */}
            <div className="grid grid-cols-2 gap-gutter-md border border-light-outline bg-light-surface-secondary p-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <Truck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-body text-body-sm text-light-on-surface">
                  Free Shipping
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <Lock className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-body text-body-sm text-light-on-surface">
                  WhatsApp Checkout
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-body text-body-sm text-light-on-surface">
                  1-Year Warranty
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <RefreshCw className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-body text-body-sm text-light-on-surface">
                  7 Day Free Replacement
                </span>
              </div>
            </div>

            {/* Accordion Details */}
            <div className="border-t border-light-outline divide-y divide-light-outline">
              <details open className="py-gutter-md group">
                <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-sm text-light-on-surface">
                  <span>
                    {isPerfume
                      ? "Fragrance Notes & Ingredients"
                      : "Product Details & Specifications"}
                  </span>
                  <ChevronDown
                    className="w-4 h-4 text-light-on-surface-muted group-open:rotate-180 transition-transform"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </summary>
                {isPerfume && fragranceNotes ? (
                  <div className="pt-gutter-md flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-[10.5px] sm:text-[11px] leading-4 uppercase tracking-widest text-champagne-dark whitespace-nowrap">
                        Olfactory Notes
                      </span>
                      <span className="font-label text-[10.5px] sm:text-[11px] leading-4 uppercase tracking-wider text-light-on-surface-muted whitespace-nowrap">
                        Top · Mid · Base
                      </span>
                    </div>

                    <div className="border border-light-outline bg-light-surface-secondary divide-y divide-light-outline">
                      {PERFUME_NOTE_TIERS.map((tier) => {
                        const tierNotes = fragranceNotes[tier.key];
                        const tierDescription = fragranceNotes[tier.descKey];
                        if (!tierNotes.length) return null;
                        return (
                          <div
                            key={tier.key}
                            className="grid grid-cols-[124px_1fr] sm:grid-cols-[136px_1fr] items-stretch"
                          >
                            <div className="px-3 sm:px-gutter-md py-3 border-r border-light-outline flex flex-col justify-center">
                              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface whitespace-nowrap">
                                {tier.label}
                              </span>
                              <span className="font-body text-[11px] leading-4 text-light-on-surface-muted">
                                {tier.role}
                              </span>
                            </div>
                            <div className="px-3 sm:px-gutter-md py-3 flex flex-col justify-center gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {tierNotes.map((note) => (
                                  <span
                                    key={note}
                                    className="inline-flex items-center border border-light-outline bg-light-surface px-2.5 py-1 font-body text-body-sm text-light-on-surface"
                                  >
                                    {note}
                                  </span>
                                ))}
                              </div>
                              {tierDescription && (
                                <p className="font-body text-[12px] leading-4 text-light-on-surface-muted">
                                  {tierDescription}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-px bg-light-outline border border-light-outline">
                      {[
                        {
                          label: "Concentration",
                          value: defaultVariant?.subLabel || "Extrait de Parfum",
                        },
                        {
                          label: "Volume",
                          value: product.specs?.capacity || "100 ml / 3.4 fl oz",
                        },
                        {
                          label: "Ingredients",
                          value: "Fine French Perfume Oils",
                        },
                        {
                          label: "Flacon",
                          value: "Heavy Architectural Glass",
                        },
                      ].map((spec) => (
                        <div key={spec.label} className="bg-light-surface p-3 flex flex-col gap-0.5">
                          <span className="font-label text-[11px] leading-4 uppercase tracking-wider text-light-on-surface-muted">
                            {spec.label}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="pt-gutter-sm font-body text-body-sm text-light-on-surface-muted flex flex-col gap-gutter-xs">
                    {product.specs?.notes && <p>{product.specs.notes}</p>}
                    {product.specs?.dimensions && <p>{product.specs.dimensions}</p>}
                    {product.specs?.capacity && <p>{product.specs.capacity}</p>}
                    {product.specs?.compartments && <p>{product.specs.compartments}</p>}
                    {product.specs?.materials && <p>{product.specs.materials}</p>}
                  </div>
                )}
              </details>

              {product.specs?.care && (
                <details className="py-gutter-md group">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-sm text-light-on-surface">
                    <span>Care Instructions</span>
                    <ChevronDown
                      className="w-4 h-4 text-light-on-surface-muted group-open:rotate-180 transition-transform"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pt-gutter-sm font-body text-body-sm text-light-on-surface-muted">
                    <p>{product.specs.care}</p>
                  </div>
                </details>
              )}

              <details className="py-gutter-md group">
                <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-sm text-light-on-surface">
                  <span>Shipping, Returns &amp; 1-Year Warranty</span>
                  <ChevronDown
                    className="w-4 h-4 text-light-on-surface-muted group-open:rotate-180 transition-transform"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-gutter-sm font-body text-body-sm text-light-on-surface-muted flex flex-col gap-gutter-xs">
                  <p>
                    Orders are dispatched within 24–48 business hours and arrive across India in 3–6 business days.
                  </p>
                  <p>
                    Covered by our complimentary{" "}
                    <Link href="/our-story#warranty" className="underline text-light-on-surface">
                      1-year warranty
                    </Link>{" "}
                    and{" "}
                    <Link href="/refund-policy" className="underline text-light-on-surface">
                      7-day replacement policy
                    </Link>
                    .
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      {product.id === "millionaire" && (
        <MillionaireShowcase
          product={product}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      {product.id === "sweetheart" && (
        <SweetheartShowcase
          product={product}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      {product.id === "summer-oud" && (
        <SummerOudShowcase
          product={product}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      {/* Craft & Capacity (non-perfume products) */}
      {!isPerfume && craftCapacity && (
        <section
          aria-label="Craft and Capacity"
          className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg"
        >
          <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
            <div className="max-w-2xl mb-gutter-xl">
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                {craftCapacity.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
                {craftCapacity.heading}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-muted">
                {craftCapacity.description}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-light-outline border border-light-outline mb-gutter-xl">
              {craftCapacity.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-light-surface p-gutter-md flex flex-col gap-1"
                >
                  <span className="font-label text-[11px] leading-4 uppercase tracking-wider text-light-on-surface-muted">
                    {metric.label}
                  </span>
                  <span className="font-body text-body-sm md:text-body-md font-medium text-light-on-surface">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                craftCapacity.details.length >= 4
                  ? "lg:grid-cols-4"
                  : craftCapacity.details.length === 3
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-2"
              } gap-gutter-lg`}
            >
              {craftCapacity.details.map((detail) => (
                <div
                  key={detail.title}
                  className="bg-light-surface border border-light-outline p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="relative aspect-square bg-light-surface-secondary overflow-hidden">
                    <Image
                      src={detail.image}
                      alt={detail.alt}
                      fill
                      sizes={
                        craftCapacity.details.length >= 4
                          ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          : "(max-width: 640px) 100vw, 33vw"
                      }
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {detail.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    {detail.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section
          aria-label="Related Products"
          className={`${
            isPerfume && product.id !== "millionaire" && product.id !== "sweetheart"
              ? "bg-light-surface-secondary"
              : "bg-light-surface"
          } border-t border-light-outline py-section-md lg:py-section-lg`}
        >
          <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl pb-gutter-md border-b border-light-outline">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                  {product.bagStyleLabel || product.categoryLabel}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {product.category === "perfumes"
                    ? "Complementary Fragrances"
                    : "More Like This"}
                </h2>
              </div>
              <Link
                href={categoryPath}
                className="font-label text-label-md uppercase tracking-widest text-light-on-surface border-b border-light-primary pb-gutter-xs hover:text-champagne-dark self-start sm:self-auto"
              >
                View All Editions
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  listName={`Related to ${product.name}`}
                  bordered
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Mobile Purchase Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline px-page-margin py-3 flex items-center justify-between gap-gutter-md shadow-drawer">
        <div className="shrink-0">
          <p className="font-title text-title-md text-light-on-surface tabular-nums">
            {formatINR(product.price)}
          </p>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            {selectedSize ? `Size ${selectedSize} · 1-Yr Warranty` : "1-Year Warranty"}
          </p>
        </div>
        <button
          type="button"
          disabled={!isInStock}
          onClick={handleAddToCart}
          className="flex-1 min-h-[48px] flex items-center justify-center text-center bg-light-primary text-light-on-primary py-gutter-md px-gutter-lg font-label text-label-lg uppercase tracking-widest hover:bg-champagne-dark transition-colors duration-state-change disabled:opacity-50"
        >
          {isInStock ? "ADD TO CART" : "OUT OF STOCK"}
        </button>
      </div>
    </>
  );
}
