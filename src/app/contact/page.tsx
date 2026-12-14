import Link from "next/link";
import React from "react";
import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppSupportUrl, SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us — Client Concierge & Support | AMBRÉ",
  description:
    "Contact AMBRÉ Client Concierge via WhatsApp or email for order confirmation, sizing guidance, and 1-year warranty assistance.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin text-center">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
            Client Concierge
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface mb-gutter-sm">
            Contact AMBRÉ
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted">
            Personal assistance for orders, fragrance recommendations, linen sizing, and 1-year warranty claims.
          </p>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            <div className="border border-light-outline p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div>
                <MessageCircle className="w-6 h-6 text-champagne-dark mb-gutter-md" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  WhatsApp Concierge
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted mb-gutter-md">
                  Fastest channel for order tracking, delivery checks, and direct orders across India.
                </p>
                <p className="font-title text-title-md text-light-on-surface tabular-nums">
                  {SITE_CONFIG.whatsappDisplay}
                </p>
              </div>
              <a
                href={buildWhatsAppSupportUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-light-primary text-light-on-primary py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
              >
                Message on WhatsApp
              </a>
            </div>

            <div className="border border-light-outline p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div>
                <Mail className="w-6 h-6 text-champagne-dark mb-gutter-md" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  Email Client Care
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted mb-gutter-md">
                  For detailed enquiries, bulk gifting requests, or documented warranty submissions.
                </p>
                <p className="font-title text-title-md text-light-on-surface">
                  {SITE_CONFIG.supportEmail}
                </p>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="w-full text-center border border-light-primary text-light-on-surface py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-light-surface-secondary transition-colors"
              >
                Send Email
              </a>
            </div>

            <div className="border border-light-outline p-gutter-xl bg-light-surface-secondary flex flex-col justify-between gap-gutter-lg">
              <div>
                <ShieldCheck className="w-6 h-6 text-champagne-dark mb-gutter-md" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
                  Warranty &amp; Support Hours
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-muted mb-gutter-md">
                  Monday – Saturday, 10:00 AM to 7:00 PM IST. Warranty eligibility reviews completed within 24–48 business hours.
                </p>
              </div>
              <Link
                href="/our-story#warranty"
                className="w-full text-center border border-light-primary text-light-on-surface py-gutter-sm px-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-light-surface transition-colors"
              >
                View Warranty Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
