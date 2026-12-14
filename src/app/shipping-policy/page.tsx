import Link from "next/link";
import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shipping & Delivery Policy | AMBRÉ",
  description:
    "AMBRÉ India shipping timelines: 24–48 business hour dispatch, 3–6 business day pan-India delivery, and complimentary shipping eligibility.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shipping Policy", path: "/shipping-policy" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
            Client Care
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Shipping &amp; Delivery Policy
          </h1>
        </div>
      </section>

      <section className="py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin flex flex-col gap-gutter-lg font-body text-body-md text-light-on-surface-muted">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              1. Dispatch Timeline
            </h2>
            <p>
              Confirmed orders are inspected, packed, and dispatched within 24–48 business hours (excluding Sundays and public holidays).
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              2. Pan-India Delivery Estimates
            </h2>
            <p>
              Standard delivery across serviceable Indian PIN codes typically arrives within 3–6 business days from dispatch, depending on destination metro or regional courier connectivity.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              3. Shipping Charges
            </h2>
            <p>
              AMBRÉ provides complimentary express shipping across India on all orders. Any special delivery requests are confirmed clearly during your WhatsApp order confirmation.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              4. Tracking &amp; Delivery Support
            </h2>
            <p>
              Once dispatched, tracking details are shared directly on your WhatsApp number or email. For delivery assistance, write to{" "}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="underline text-light-on-surface">
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              or visit{" "}
              <Link href="/contact" className="underline text-light-on-surface">
                Contact Us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
