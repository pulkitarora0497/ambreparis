import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | AMBRÉ",
  description:
    "How AMBRÉ collects, uses, and protects your information in accordance with Indian privacy standards and cookie consent preferences.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
            Legal &amp; Compliance
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="py-section-md">
        <div className="max-w-3xl mx-auto px-page-margin flex flex-col gap-gutter-lg font-body text-body-md text-light-on-surface-muted">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              1. Information You Provide
            </h2>
            <p>
              When you prepare an order on AMBRÉ, you enter your full name, mobile number, and delivery address solely to format your WhatsApp order message. This information is used directly in your WhatsApp conversation to fulfill delivery and is not transmitted to analytics or advertising pixels.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              2. Local Storage &amp; Essential Cookies
            </h2>
            <p>
              We use browser LocalStorage strictly to retain your shopping cart items, order notes, and cookie consent choices across page refreshes.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              3. Optional Analytics &amp; Marketing Tags
            </h2>
            <p>
              With your explicit consent, AMBRÉ uses Google Tag Manager, Google Analytics 4, and Meta Pixel (supporting Google Consent Mode v2) to measure aggregate catalogue interest and site performance. Personally identifiable details such as names, mobile numbers, and street addresses are never sent to GA4 or Meta Pixel. You may update or withdraw consent anytime via Cookie Preferences in the footer.
            </p>
          </div>
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-xs">
              4. Data Protection &amp; Contact (India)
            </h2>
            <p>
              In accordance with applicable Indian data protection laws including the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000, you may request access, correction, or deletion of any order correspondence by contacting{" "}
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
