"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Gift, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { SPECIAL_GIFT_DURATION_SECONDS, useCart } from "@/context/CartContext";
import { trackBeginCheckout } from "@/lib/analytics";
import { formatCartProductName, formatINR } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    totalDiscount,
    giftSecondsRemaining,
    isDrawerOpen,
    orderNote,
    closeDrawer,
    setOrderNote,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const [noteOpen, setNoteOpen] = useState(false);
  const giftMinutes = String(Math.floor(giftSecondsRemaining / 60)).padStart(2, "0");
  const giftSeconds = String(giftSecondsRemaining % 60).padStart(2, "0");
  const giftProgress = Math.min(
    100,
    Math.max(0, Math.round((giftSecondsRemaining / SPECIAL_GIFT_DURATION_SECONDS) * 100))
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-cart-title"
    >
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-dark-surface/40 transition-opacity duration-300"
        onClick={closeDrawer}
      />

      {/* Slide-over drawer matching Stitch Cart Drawer */}
      <aside className="relative z-10 w-full max-w-[420px] md:w-[440px] h-full bg-light-surface border-l border-light-outline flex flex-col justify-between shadow-drawer overflow-y-auto">
        <div className="flex flex-col">
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-md border-b border-light-outline bg-light-surface sticky top-0 z-10">
            <div className="flex items-baseline gap-gutter-xs min-w-0">
              <h2
                id="drawer-cart-title"
                className="font-headline text-headline-sm text-light-on-surface"
              >
                Your Cart
              </h2>
              <span className="font-label text-label-md tabular-nums text-champagne-dark font-semibold shrink-0">
                ({totalItems})
              </span>
            </div>
            <button
              type="button"
              aria-label="Close cart"
              onClick={closeDrawer}
              className="inline-flex items-center justify-center w-9 h-9 text-light-on-surface hover:bg-light-surface-secondary transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* 2-Minute Special Gift Timer Banner */}
          {items.length > 0 && (
            <div className="px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-md bg-champagne-light/50 border-b border-champagne/40">
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
                <div className="flex items-center gap-gutter-xs min-w-0">
                  <Gift
                    className="w-4 h-4 text-champagne-dark shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-sm text-light-on-surface font-medium truncate">
                    {giftSecondsRemaining > 0
                      ? "Special gift unlocked. Place order now"
                      : "Special gift reserved briefly. Order now"}
                  </p>
                </div>
                <span
                  aria-label={`Special gift timer ${giftMinutes}:${giftSeconds}`}
                  className="shrink-0 bg-light-primary text-light-on-primary px-2 py-0.5 font-label text-label-sm tabular-nums font-semibold"
                >
                  {giftMinutes}:{giftSeconds}
                </span>
              </div>
              <div className="w-full h-1 bg-light-outline">
                <div
                  className="h-1 bg-champagne-dark transition-all duration-1000 ease-linear"
                  style={{ width: `${giftProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Empty Cart State */}
          {items.length === 0 ? (
            <div className="px-gutter-lg py-section-md text-center flex flex-col items-center gap-gutter-md">
              <ShoppingCart
                className="w-8 h-8 text-light-on-surface-muted"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <div>
                <p className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  Your bag is currently empty.
                </p>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Explore our fine French perfumes, 60 LEA pure linen shirts, full-grain wallets, and woven totes.
                </p>
              </div>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
              >
                Explore Catalogue
              </Link>
            </div>
          ) : (
            <>
              {/* Cart Line Items */}
              <div className="divide-y divide-light-outline px-gutter-md sm:px-gutter-lg">
                {items.map((item) => {
                  const lineTotal = item.price * item.quantity;
                  const compareTotal = item.mrp * item.quantity;
                  const displayName = formatCartProductName(item.name, item.variantLabel);
                  const variantDisplay = [item.variantLabel, item.size ? `Size ${item.size}` : ""]
                    .filter(Boolean)
                    .join(", ");

                  return (
                    <div
                      key={`${item.productId}-${item.variantId || ""}-${item.size || ""}`}
                      className="py-gutter-md flex gap-gutter-md"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeDrawer}
                        className="relative w-16 h-16 sm:w-20 sm:h-20 bg-light-surface-secondary overflow-hidden shrink-0"
                      >
                        <Image
                          src={item.image}
                          alt={item.altText}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-gutter-sm">
                            <h3 className="font-headline text-title-lg text-light-on-surface leading-snug min-w-0">
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={closeDrawer}
                                className="hover:text-champagne-dark transition-colors"
                              >
                                {displayName}
                              </Link>
                            </h3>
                            <button
                              type="button"
                              aria-label={`Remove ${displayName}`}
                              onClick={() =>
                                removeFromCart(item.productId, item.variantId, item.size)
                              }
                              className="text-light-on-surface-muted hover:text-light-on-surface transition-colors shrink-0 p-1"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                            </button>
                          </div>
                          {variantDisplay && (
                            <p className="font-body text-body-sm text-light-on-surface-muted mt-0.5">
                              {variantDisplay}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-gutter-sm gap-gutter-sm">
                          <div className="inline-flex items-center border border-outline-strong">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${displayName}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity - 1,
                                  item.variantId,
                                  item.size
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center hover:bg-light-surface-secondary"
                            >
                              <Minus className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center font-body text-body-sm tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${displayName}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity + 1,
                                  item.variantId,
                                  item.size
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center hover:bg-light-surface-secondary"
                            >
                              <Plus className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex items-baseline gap-gutter-xs tabular-nums shrink-0">
                            {compareTotal > lineTotal && (
                              <span className="font-body text-body-sm text-light-on-surface-muted line-through">
                                {formatINR(compareTotal)}
                              </span>
                            )}
                            <span className="font-title text-title-sm text-light-on-surface">
                              {formatINR(lineTotal)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Collapsible Order Note */}
              <div className="px-gutter-md sm:px-gutter-lg py-gutter-sm border-t border-light-outline">
                {noteOpen || orderNote.trim().length > 0 ? (
                  <div>
                    <div className="flex items-center justify-between mb-gutter-xs">
                      <label
                        htmlFor="drawer-order-note"
                        className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted"
                      >
                        Gift Message / Note
                      </label>
                      {!orderNote.trim() && (
                        <button
                          type="button"
                          onClick={() => setNoteOpen(false)}
                          className="font-label text-label-sm text-light-on-surface-muted hover:text-light-on-surface"
                        >
                          Hide
                        </button>
                      )}
                    </div>
                    <input
                      id="drawer-order-note"
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="Add delivery instructions or a gift note..."
                      className="w-full bg-light-surface border border-light-outline px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:outline-none focus:border-light-primary"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setNoteOpen(true)}
                    className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted hover:text-light-on-surface transition-colors"
                  >
                    + Add gift message or delivery note
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer Summary & Checkout CTA */}
        {items.length > 0 && (
          <div className="p-gutter-md sm:p-gutter-lg border-t border-light-outline bg-light-surface flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between font-body text-body-sm text-light-on-surface-muted">
                <span>Shipping</span>
                <span className="text-champagne-dark">Complimentary</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between font-body text-body-sm text-success font-medium tabular-nums">
                  <span>Savings</span>
                  <span>−{formatINR(totalDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline font-title text-title-md text-light-on-surface tabular-nums pt-gutter-sm mt-0.5 border-t border-light-outline">
                <span>Subtotal</span>
                <span className="font-title text-title-lg text-light-on-surface">
                  {formatINR(subtotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <Link
                href="/checkout"
                onClick={() => {
                  trackBeginCheckout(items);
                  closeDrawer();
                }}
                className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary py-gutter-sm sm:py-gutter-md font-label text-label-lg uppercase tracking-widest hover:bg-champagne-dark transition-colors"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
