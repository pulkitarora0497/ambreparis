"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Mail, MessageCircle } from "lucide-react";
import { useConsent } from "@/context/ConsentContext";
import { buildWhatsAppSupportUrl, SITE_CONFIG } from "@/lib/format";

export function Footer() {
  const { openPreferences } = useConsent();

  return (
    <footer className="bg-light-surface border-t border-light-outline">
      <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg py-section-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-light-outline">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Link href="/" className="self-start" aria-label="AMBRÉ Home">
              <Image
                src="/images/ambre-logo.png"
                alt="AMBRÉ"
                width={580}
                height={170}
                className="h-9 lg:h-10 w-auto object-contain"
              />
            </Link>
            <p className="font-body text-body-sm text-light-on-surface-muted max-w-xs">
              AMBRÉ: The Art of Everyday Luxury. Thoughtfully crafted essentials designed for modern daily life.
            </p>
            <div className="flex items-center gap-gutter-lg pt-gutter-xs">
              <Link
                href="/contact"
                className="font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:text-champagne-dark transition-colors duration-state-change"
              >
                Client Concierge
              </Link>
              <a
                href={buildWhatsAppSupportUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm uppercase tracking-widest text-light-on-surface hover:text-champagne-dark transition-colors duration-state-change"
              >
                WhatsApp Support
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase tracking-widest text-light-on-surface mb-gutter-xs">
              Collections
            </h3>
            <Link
              href="/collections/perfumes"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Perfumes
            </Link>
            <Link
              href="/collections/shirts"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Pure Linen Shirt (60 LEA)
            </Link>
            <Link
              href="/collections/wallets"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Leather Wallets
            </Link>
            <Link
              href="/collections/women-bags"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Women&apos;s Bags
            </Link>
            <Link
              href="/products"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              All Products
            </Link>
            <Link
              href="/our-story"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              About AMBRÉ
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase tracking-widest text-light-on-surface mb-gutter-xs">
              Client Care
            </h3>
            <Link
              href="/faq"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              FAQ &amp; Support
            </Link>
            <Link
              href="/contact"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Contact Us
            </Link>
            <Link
              href="/shipping-policy"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Shipping &amp; Delivery
            </Link>
            <Link
              href="/refund-policy"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Cancellation &amp; Refund Policy
            </Link>
            <Link
              href="/our-story#warranty"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Warranty Policy
            </Link>
            <Link
              href="/privacy-policy"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="font-body text-body-sm text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change"
            >
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md uppercase tracking-widest text-light-on-surface mb-gutter-xs">
              Contact Us
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-muted">
              Client concierge &amp; order support
            </p>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface hover:text-champagne-dark transition-colors duration-state-change"
            >
              <Mail className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{SITE_CONFIG.supportEmail}</span>
            </a>
            <a
              href={buildWhatsAppSupportUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface hover:text-champagne-dark transition-colors duration-state-change tabular-nums"
            >
              <MessageCircle className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{SITE_CONFIG.whatsappDisplay} (WhatsApp)</span>
            </a>
            <button
              type="button"
              onClick={openPreferences}
              className="self-start mt-gutter-xs font-label text-label-sm uppercase tracking-wider text-light-on-surface-muted underline hover:text-light-on-surface transition-colors duration-state-change"
            >
              Cookie Preferences
            </button>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-light-on-surface-muted">
            © 2026 AMBRÉ. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Complimentary 1-Year Warranty on eligible purchases
          </p>
        </div>
      </div>
    </footer>
  );
}
