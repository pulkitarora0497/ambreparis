import Link from "next/link";
import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions | AMBRÉ",
  description:
    "Terms and conditions governing the use of the AMBRÉ storefront, INR pricing, WhatsApp order confirmation, and 1-year warranty.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
            Legal &amp; Compliance
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      <section className="py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin flex flex-col gap-gutter-lg font-body text-body-md text-light-on-surface-muted">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              1. Storefront &amp; Pricing
            </h2>
            <p>
              All prices displayed on AMBRÉ are in Indian Rupees (INR). While we take care to maintain accurate product pricing and availability in our static catalogue, prices and stock status are confirmed prior to dispatch.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              2. WhatsApp Order Confirmation
            </h2>
            <p>
              Submitting checkout details opens a pre-filled WhatsApp order enquiry to {SITE_CONFIG.whatsappDisplay}. Initiating WhatsApp does not constitute a binding contract or confirmed order until our client concierge verifies availability and confirms your order in WhatsApp.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              3. Warranty, Shipping &amp; Returns
            </h2>
            <p>
              All eligible orders are governed by our{" "}
              <Link href="/our-story#warranty" className="underline text-light-on-surface">
                1-Year Complimentary Warranty
              </Link>
              ,{" "}
              <Link href="/shipping-policy" className="underline text-light-on-surface">
                Shipping Policy
              </Link>
              , and{" "}
              <Link href="/refund-policy" className="underline text-light-on-surface">
                Cancellation &amp; Refund Policy
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              4. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of India. For any disputes or queries, please reach out to{" "}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="underline text-light-on-surface">
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
