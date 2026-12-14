import Link from "next/link";
import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cancellation, Return & Refund Policy | AMBRÉ",
  description:
    "AMBRÉ 7-day replacement, return eligibility, order cancellation before dispatch, and refund timeline.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cancellation & Refund Policy", path: "/refund-policy" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
            Client Care
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Cancellation, Return &amp; Refund Policy
          </h1>
        </div>
      </section>

      <section className="py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin flex flex-col gap-gutter-lg font-body text-body-md text-light-on-surface-muted">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              1. Order Cancellation
            </h2>
            <p>
              Orders placed via WhatsApp may be modified or cancelled at no charge prior to dispatch. Simply reply to your WhatsApp order thread or email {SITE_CONFIG.supportEmail} with your order ID before shipment confirmation.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              2. 7-Day Free Replacement &amp; Returns
            </h2>
            <p>
              Unused items in original packaging with all tags, boxes, and fragrance safety seals intact are eligible for a 7-day replacement or return from the date of delivery. For transit damage or wrong item received, please share an unboxing photo within 48 hours of delivery.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              3. Refund Processing
            </h2>
            <p>
              Once returned items pass quality inspection at our warehouse, approved refunds are initiated within 5–7 business days to your original payment method.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              4. 1-Year Warranty Claims
            </h2>
            <p>
              Manufacturing defects arising after the 7-day window remain covered for 12 months under our{" "}
              <Link href="/our-story#warranty" className="underline text-light-on-surface">
                1-Year Complimentary Warranty
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
