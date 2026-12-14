"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";
import { BAG_STYLES_DIRECTORY, UPCOMING_BAG_STYLES } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

export function Header() {
  const pathname = usePathname();
  const { totalItems, openDrawer, hydrated } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileBagsOpen, setMobileBagsOpen] = useState(false);

  const isActive = (prefix: string) =>
    pathname === prefix || pathname.startsWith(`${prefix}/`);
  const cartCount = hydrated ? totalItems : 0;
  const hasCartItems = cartCount > 0;

  return (
    <>
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-8 xl:px-page-margin-lg h-16 lg:h-20 flex items-center justify-between gap-gutter-md xl:gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:bg-light-surface-secondary transition-colors duration-state-change"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <Link
              href="/"
              className="flex items-center shrink-0"
              aria-label="AMBRÉ Home"
            >
              <Image
                src="/images/ambre-logo.png"
                alt="AMBRÉ"
                width={580}
                height={170}
                priority
                className="h-8 sm:h-9 lg:h-9 xl:h-11 w-auto object-contain"
              />
            </Link>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-gutter-xl"
          >
            <Link
              href="/collections/perfumes"
              className={`whitespace-nowrap shrink-0 font-label text-label-md uppercase tracking-widest transition-colors duration-state-change pb-0.5 ${
                isActive("/collections/perfumes")
                  ? "text-light-on-surface border-b border-light-primary"
                  : "text-light-on-surface hover:text-champagne-dark"
              }`}
            >
              Perfumes
            </Link>
            <Link
              href="/collections/shirts"
              className={`whitespace-nowrap shrink-0 font-label text-label-md uppercase tracking-widest transition-colors duration-state-change pb-0.5 ${
                isActive("/collections/shirts")
                  ? "text-light-on-surface border-b border-light-primary"
                  : "text-light-on-surface hover:text-champagne-dark"
              }`}
            >
              Linen Shirts
            </Link>
            <Link
              href="/collections/wallets"
              className={`whitespace-nowrap shrink-0 font-label text-label-md uppercase tracking-widest transition-colors duration-state-change pb-0.5 ${
                isActive("/collections/wallets")
                  ? "text-light-on-surface border-b border-light-primary"
                  : "text-light-on-surface hover:text-champagne-dark"
              }`}
            >
              Leather Wallets
            </Link>

            <div className="relative group shrink-0">
              <Link
                href="/collections/women-bags"
                aria-haspopup="true"
                className={`whitespace-nowrap inline-flex items-center gap-gutter-xs font-label text-label-md uppercase tracking-widest transition-colors duration-state-change pb-0.5 ${
                  isActive("/collections/women-bags")
                    ? "text-light-on-surface border-b border-light-primary"
                    : "text-light-on-surface hover:text-champagne-dark"
                }`}
              >
                <span>Women&apos;s Bags</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full pt-gutter-sm z-50 w-64">
                <div className="bg-light-surface border border-light-outline py-gutter-sm flex flex-col shadow-drawer">
                  <Link
                    href="/collections/women-bags"
                    className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-champagne-dark border-b border-light-outline hover:bg-light-surface-secondary"
                  >
                    All Bag Styles
                  </Link>
                  {BAG_STYLES_DIRECTORY.map((style) => (
                    <Link
                      key={style.slug}
                      href={style.href}
                      className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface hover:bg-light-surface-secondary hover:text-champagne-dark"
                    >
                      {style.name}
                    </Link>
                  ))}
                  {UPCOMING_BAG_STYLES.map((u) => (
                    <Link
                      key={u.id}
                      href={`/collections/women-bags#${u.id}`}
                      className="px-gutter-md py-gutter-sm font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted hover:bg-light-surface-secondary hover:text-light-on-surface"
                    >
                      {u.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/products"
              className={`whitespace-nowrap shrink-0 font-label text-label-md uppercase tracking-widest transition-colors duration-state-change pb-0.5 ${
                pathname === "/products"
                  ? "text-light-on-surface border-b border-light-primary"
                  : "text-light-on-surface hover:text-champagne-dark"
              }`}
            >
              Catalogue
            </Link>
          </nav>

          <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className={`whitespace-nowrap inline-flex items-center gap-gutter-xs px-2.5 h-10 border transition-all duration-state-change ${
                hasCartItems
                  ? "bg-light-primary text-light-on-primary border-light-primary hover:bg-champagne-dark hover:border-champagne-dark shadow-sm"
                  : "bg-transparent text-light-on-surface border-transparent hover:bg-light-surface-secondary"
              }`}
            >
              <ShoppingCart
                className="w-5 h-5"
                strokeWidth={hasCartItems ? 1.75 : 1.5}
                aria-hidden="true"
              />
              {hasCartItems ? (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-champagne text-deep-charcoal inline-flex items-center justify-center font-label text-label-sm tabular-nums font-semibold leading-none">
                  {cartCount}
                </span>
              ) : (
                <span className="font-label text-label-sm tabular-nums text-light-on-surface-muted font-medium">
                  (0)
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-dark-surface/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav className="relative z-10 w-full max-w-xs bg-light-surface h-full border-r border-light-outline flex flex-col justify-between overflow-y-auto shadow-drawer">
            <div>
              <div className="h-16 px-page-margin border-b border-light-outline flex items-center justify-between">
                <Image
                  src="/images/ambre-logo.png"
                  alt="AMBRÉ"
                  width={580}
                  height={170}
                  className="h-8 w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-secondary"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              <div className="p-page-margin flex flex-col divide-y divide-light-outline">
                <Link
                  href="/collections/perfumes"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  Perfumes
                </Link>
                <Link
                  href="/collections/shirts"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  Linen Shirts
                </Link>
                <Link
                  href="/collections/wallets"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  Leather Wallets
                </Link>
                <div className="py-gutter-md">
                  <button
                    type="button"
                    onClick={() => setMobileBagsOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between font-label text-label-md uppercase tracking-widest text-light-on-surface"
                  >
                    <span>Women&apos;s Bags</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileBagsOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                  {mobileBagsOpen && (
                    <div className="mt-gutter-sm pl-gutter-md flex flex-col gap-gutter-sm border-l border-light-outline">
                      <Link
                        href="/collections/women-bags"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-body text-body-sm text-champagne-dark"
                      >
                        All Bag Styles
                      </Link>
                      {BAG_STYLES_DIRECTORY.map((style) => (
                        <Link
                          key={style.slug}
                          href={style.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface"
                        >
                          {style.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link
                  href="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  All Products
                </Link>
                <Link
                  href="/our-story"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  Our Story &amp; Warranty
                </Link>
                <Link
                  href="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  FAQ &amp; Support
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface"
                >
                  Shopping Cart ({hydrated ? totalItems : 0})
                </Link>
              </div>
            </div>
            <div className="p-page-margin border-t border-light-outline bg-light-surface-secondary">
              <p className="font-body text-body-sm text-light-on-surface-muted">
                Complimentary 1-Year Warranty on eligible purchases.
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
