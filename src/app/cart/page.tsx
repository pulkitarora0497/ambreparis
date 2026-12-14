"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { trackBeginCheckout, trackViewCart } from "@/lib/analytics";
import { formatCartProductName, formatINR } from "@/lib/format";

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    compareSubtotal,
    totalDiscount,
    orderNote,
    hydrated,
    setOrderNote,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const trackedRef = useRef(false);
  useEffect(() => {
    if (hydrated && items.length > 0 && !trackedRef.current) {
      trackedRef.current = true;
      trackViewCart(items);
    }
  }, [hydrated, items]);

  return (
    <main className="flex-1 bg-light-surface py-section-sm lg:py-section-md">
      <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
        <nav
          aria-label="Breadcrumb"
          className="mb-gutter-md flex items-center gap-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted"
        >
          <Link href="/" className="hover:text-light-on-surface">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">Shopping Cart</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-light-outline pb-gutter-lg mb-gutter-xl">
          <div>
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              Order Review
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Your Shopping Cart ({hydrated ? totalItems : 0})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted underline hover:text-light-on-surface self-start sm:self-auto"
            >
              Clear Cart
            </button>
          )}
        </div>

        {!hydrated ? (
          <div className="py-section-md font-body text-body-md text-light-on-surface-muted">
            Loading your bag...
          </div>
        ) : items.length === 0 ? (
          <div className="border border-light-outline bg-light-surface-secondary p-section-sm lg:p-section-md text-center flex flex-col items-center gap-gutter-md">
            <ShoppingCart
              className="w-10 h-10 text-light-on-surface-muted"
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Your cart is empty.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted max-w-md">
              Discover fine French fragrances, breathable 60 LEA pure linen shirts, full-grain leather wallets, and artisan woven totes.
            </p>
            <Link
              href="/products"
              className="bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline border-t border-b border-light-outline">
              {items.map((item) => {
                const lineTotal = item.price * item.quantity;
                const compareTotal = item.mrp * item.quantity;
                const displayName = formatCartProductName(item.name, item.variantLabel);
                const variantDisplay = [
                  item.variantLabel,
                  item.size ? `Size ${item.size}` : "",
                ]
                  .filter(Boolean)
                  .join(", ");

                return (
                  <div
                    key={`${item.productId}-${item.variantId || ""}-${item.size || ""}`}
                    className="py-gutter-lg flex gap-gutter-md sm:gap-gutter-lg"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative w-24 h-24 sm:w-28 sm:h-28 bg-light-surface-secondary overflow-hidden shrink-0 border border-light-outline"
                    >
                      <Image
                        src={item.image}
                        alt={item.altText}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-sm">
                      <div className="flex justify-between items-start gap-gutter-md">
                        <div>
                          <span className="font-label text-label-sm uppercase tracking-wider text-champagne-dark block">
                            {item.categoryLabel}
                          </span>
                          <h2 className="font-headline text-headline-sm text-light-on-surface">
                            <Link
                              href={`/products/${item.slug}`}
                              className="hover:text-champagne-dark"
                            >
                              {displayName}
                            </Link>
                          </h2>
                          <p className="font-body text-body-sm text-light-on-surface-muted">
                            {variantDisplay}
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() =>
                            removeFromCart(
                              item.productId,
                              item.variantId,
                              item.size
                            )
                          }
                          className="text-light-on-surface-muted hover:text-light-on-surface p-1"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-gutter-md">
                        <div className="inline-flex items-center border border-outline-strong">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity - 1,
                                item.variantId,
                                item.size
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-light-surface-secondary"
                          >
                            <Minus className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </button>
                          <span className="w-10 text-center font-body text-body-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.quantity + 1,
                                item.variantId,
                                item.size
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-light-surface-secondary"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-baseline gap-gutter-sm tabular-nums">
                          {compareTotal > lineTotal && (
                            <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                              {formatINR(compareTotal)}
                            </span>
                          )}
                          <span className="font-title text-title-md text-light-on-surface">
                            {formatINR(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="py-gutter-lg">
                <label
                  htmlFor="cart-page-note"
                  className="block font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted mb-gutter-xs"
                >
                  Order Note / Gift Message
                </label>
                <input
                  id="cart-page-note"
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Optional delivery instructions or gift message..."
                  className="w-full bg-light-surface border border-light-outline px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 border border-light-outline bg-light-surface-secondary p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline pb-gutter-sm">
                Order Summary
              </h2>

              <div className="flex flex-col gap-gutter-xs font-body text-body-sm">
                <div className="flex justify-between text-light-on-surface-muted">
                  <span>Shipping</span>
                  <span className="text-champagne-dark">Complimentary</span>
                </div>
                <div className="flex justify-between text-light-on-surface-muted">
                  <span>1-Year Warranty</span>
                  <span className="text-champagne-dark">Included</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-success font-medium tabular-nums">
                    <span>Total Savings</span>
                    <span>−{formatINR(totalDiscount)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-light-outline pt-gutter-md flex justify-between items-baseline tabular-nums">
                <span className="font-title text-title-md text-light-on-surface">
                  Total
                </span>
                <div className="flex items-baseline gap-gutter-sm">
                  {compareSubtotal > subtotal && (
                    <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                      {formatINR(compareSubtotal)}
                    </span>
                  )}
                  <span className="font-title text-title-lg text-light-on-surface">
                    {formatINR(subtotal)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={() => trackBeginCheckout(items)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary py-gutter-md px-gutter-lg font-label text-label-lg uppercase tracking-widest hover:bg-champagne-dark transition-colors"
              >
                <span>Proceed to WhatsApp Checkout</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>

              <p className="font-body text-body-sm text-light-on-surface-muted">
                No online payment gateway required. You will confirm your delivery address and send your order directly to AMBRÉ via WhatsApp.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
