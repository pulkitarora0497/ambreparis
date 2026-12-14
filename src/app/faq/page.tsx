import Link from "next/link";
import React from "react";
import { Plus } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppSupportUrl, SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions | AMBRÉ",
  description:
    "Answers to common questions about AMBRÉ shipping across India, 1-year complimentary warranty, WhatsApp orders, and 7-day replacement.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin text-center">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
            Client Care
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="bg-light-surface py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="border-t border-light-outline">
            <details className="group border-b border-light-outline" open>
              <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">
                  How long does shipping take across India?
                </span>
                <Plus className="w-5 h-5 group-open:rotate-45 transition-transform shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="pb-gutter-lg">
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Orders are dispatched within 24–48 business hours and typically arrive within 3–6 business days depending on your pincode. See our{" "}
                  <Link href="/shipping-policy" className="underline text-light-on-surface">
                    Shipping Policy
                  </Link>{" "}
                  for details.
                </p>
              </div>
            </details>

            <details className="group border-b border-light-outline">
              <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">
                  How does WhatsApp ordering work?
                </span>
                <Plus className="w-5 h-5 group-open:rotate-45 transition-transform shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="pb-gutter-lg">
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Add your chosen items to your cart and proceed to Checkout. After entering your delivery address, click &ldquo;Place Order via WhatsApp&rdquo; to send your formatted order directly to our concierge team at {SITE_CONFIG.whatsappDisplay}. Your order is confirmed once our team replies and finalizes payment/dispatch with you.
                </p>
              </div>
            </details>

            <details className="group border-b border-light-outline">
              <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">
                  How does the complimentary 1-year warranty work?
                </span>
                <Plus className="w-5 h-5 group-open:rotate-45 transition-transform shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="pb-gutter-lg">
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Every eligible AMBRÉ purchase is covered for 1 year against manufacturing defects. Reach out with your order ID for a free replacement under our{" "}
                  <Link href="/our-story#warranty" className="underline text-light-on-surface">
                    Warranty Policy
                  </Link>
                  .
                </p>
              </div>
            </details>

            <details className="group border-b border-light-outline">
              <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">
                  What is your Return &amp; Exchange policy?
                </span>
                <Plus className="w-5 h-5 group-open:rotate-45 transition-transform shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="pb-gutter-lg">
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Unused items in original packaging with tags and seals intact are eligible for 7-day replacement or return. Review full terms in our{" "}
                  <Link href="/refund-policy" className="underline text-light-on-surface">
                    Cancellation &amp; Refund Policy
                  </Link>
                  .
                </p>
              </div>
            </details>

            <details className="group border-b border-light-outline">
              <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                <span className="font-title text-title-md text-light-on-surface">
                  How can I contact AMBRÉ client support?
                </span>
                <Plus className="w-5 h-5 group-open:rotate-45 transition-transform shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="pb-gutter-lg">
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Connect with us directly via{" "}
                  <a
                    href={buildWhatsAppSupportUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-light-on-surface"
                  >
                    WhatsApp Support ({SITE_CONFIG.whatsappDisplay})
                  </a>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="underline text-light-on-surface"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>{" "}
                  for order, sizing, or warranty assistance.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
  );
}
