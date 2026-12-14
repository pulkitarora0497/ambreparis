"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useCart } from "@/context/CartContext";
import { trackSelectItem } from "@/lib/analytics";
import { calculateDiscountPercent, formatINR } from "@/lib/format";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  listName?: string;
  ctaLabel?: string;
  showCategoryBadge?: boolean;
  showDiscountBadge?: boolean;
  bordered?: boolean;
}

export function ProductCard({
  product,
  listName = "Product Grid",
  ctaLabel = "ADD TO CART",
  showCategoryBadge = true,
  showDiscountBadge = true,
  bordered = false,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = calculateDiscountPercent(product.price, product.mrp);
  const isAvailable = product.availability === "in_stock";

  const handleAdd = () => {
    const defaultSize = product.variants?.[0]?.sizes?.[1] || product.variants?.[0]?.sizes?.[0];
    addToCart(product, {
      quantity: 1,
      variantId: product.variants?.[0]?.id,
      variantLabel: product.variants?.[0]?.label || product.shortDescription,
      size: defaultSize,
      image: product.images[0],
      openCartDrawer: true,
    });
  };

  return (
    <article
      className={`group flex flex-col justify-between bg-light-surface ${
        bordered ? "border border-light-outline p-gutter-sm sm:p-gutter-md" : ""
      }`}
    >
      <div>
        <Link
          href={`/products/${product.slug}`}
          onClick={() => trackSelectItem(listName, product)}
          className="block relative overflow-hidden bg-light-surface-secondary aspect-square mb-gutter-md"
        >
          <Image
            src={product.images[0]}
            alt={product.altText}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-[1.03]"
          />
        </Link>

        {showCategoryBadge && (
          <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark block mb-gutter-xs">
            {product.bagStyleLabel || product.categoryLabel}
          </span>
        )}

        <h3 className="font-headline text-title-md sm:text-headline-sm text-light-on-surface mb-gutter-xs">
          <Link
            href={`/products/${product.slug}`}
            onClick={() => trackSelectItem(listName, product)}
            className="hover:text-champagne-dark transition-colors duration-state-change"
          >
            {product.name}
          </Link>
        </h3>

        <p className="font-body text-body-sm text-light-on-surface-muted mb-gutter-md">
          {product.shortDescription}
        </p>
      </div>

      <footer className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs tabular-nums">
          <div className="flex items-baseline gap-gutter-xs sm:gap-gutter-sm">
            <span className="font-title text-title-md text-light-on-surface">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>
          {showDiscountBadge && discount > 0 && (
            <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark whitespace-nowrap">
              Save {discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={!isAvailable}
          onClick={handleAdd}
          className="w-full text-center bg-transparent text-light-on-surface border border-light-primary py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest transition-colors duration-state-change hover:bg-light-primary hover:text-light-on-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAvailable ? ctaLabel : "Out of Stock"}
        </button>
      </footer>
    </article>
  );
}
