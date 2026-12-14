import Image from "next/image";
import Link from "next/link";
import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppSupportUrl, SITE_CONFIG } from "@/lib/format";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Story & 1-Year Complimentary Warranty | AMBRÉ",
  description:
    "Designed in Paris. Discover AMBRÉ's philosophy of everyday luxury, honest materials, direct atelier value, and our complimentary 1-year warranty policy.",
  path: "/our-story",
  image: "/images/atelier-craftsmen.jpg",
});

export default function OurStoryPage() {
  return (
    <main className="flex-1 bg-light-surface">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Story & Warranty", path: "/our-story" },
        ])}
      />

      <section className="bg-light-surface border-b border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md mb-section-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark">
              Our Philosophy
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface">
              Luxury Should Be Lived In.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-muted">
              Designed in Paris, AMBRÉ was founded with a clear conviction: everyday essentials deserve the same care, material honesty, and restraint as heirloom luxury.
            </p>
          </div>

          <div className="relative overflow-hidden aspect-[16/9] bg-light-surface-secondary">
            <Image
              src="/images/atelier-craftsmen.jpg"
              alt="Indian and French master craftsmen standing together in the AMBRÉ Paris atelier"
              fill
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="bg-light-surface-secondary border-b border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl">
          <div className="border-t border-outline-strong pt-gutter-md lg:pt-gutter-lg">
            <h2 className="font-headline text-[20px] leading-[26px] lg:text-headline-sm text-light-on-surface mb-gutter-xs">
              Honest Materials
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted leading-relaxed">
              Every material is thoughtfully sourced and selected for daily comfort, tactile quality, and lasting durability.
            </p>
          </div>
          <div className="border-t border-outline-strong pt-gutter-md lg:pt-gutter-lg">
            <h2 className="font-headline text-[20px] leading-[26px] lg:text-headline-sm text-light-on-surface mb-gutter-xs">
              Accessible Craft
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted leading-relaxed">
              By designing and delivering directly to you, we eliminate unnecessary retail markups while keeping quality uncompromised.
            </p>
          </div>
          <div className="border-t border-outline-strong pt-gutter-md lg:pt-gutter-lg">
            <h2 className="font-headline text-[20px] leading-[26px] lg:text-headline-sm text-light-on-surface mb-gutter-xs">
              1-Year Peace of Mind
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-muted leading-relaxed">
              Every eligible purchase is backed by our complimentary 1-year warranty and straightforward replacement support.
            </p>
          </div>
        </div>
      </section>

      {/* 1-Year Warranty Policy Section */}
      <section id="warranty" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md mb-section-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark">
              AMBRÉ Assurance
            </span>
            <h2 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface">
              YOUR PURCHASE. OUR PROMISE.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted">
              Every AMBRÉ purchase comes with a complimentary 1-year warranty. If a covered issue occurs during the warranty period, we will provide a free replacement in accordance with our warranty policy.
            </p>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <div className="border border-light-outline p-gutter-lg">
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-sm">
                  What Is Covered
                </h3>
                <ul className="font-body text-body-md text-light-on-surface-muted flex flex-col gap-gutter-sm">
                  <li>• Complimentary 1-year warranty from date of delivery</li>
                  <li>• No additional warranty purchase required</li>
                  <li>• Free replacement for eligible covered manufacturing issues</li>
                  <li>• Covered stitching, hardware, or vessel assembly defects</li>
                </ul>
              </div>
              <div className="border border-light-outline p-gutter-lg bg-light-surface-secondary">
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-sm">
                  What Is Not Covered
                </h3>
                <ul className="font-body text-body-md text-light-on-surface-muted flex flex-col gap-gutter-sm">
                  <li>• Accidental damage, drops, or liquid spills</li>
                  <li>• Misuse or improper care outside care guidelines</li>
                  <li>• Normal wear and tear from regular daily use</li>
                  <li>• Natural patina development over time</li>
                </ul>
              </div>
            </div>

            <div className="border border-light-outline p-gutter-xl">
              <h3 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
                Simple Warranty Claim Process
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                    Step 1
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Share your order ID and a brief photo of the issue via{" "}
                    <a
                      href={buildWhatsAppSupportUrl("a 1-Year Warranty Claim")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-light-on-surface"
                    >
                      WhatsApp Support
                    </a>{" "}
                    or{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.supportEmail}`}
                      className="underline text-light-on-surface"
                    >
                      email
                    </a>
                    .
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                    Step 2
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Our client care team reviews eligibility within 24–48 business hours.
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                    Step 3
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    Once approved, a complimentary replacement is dispatched to your address.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/faq"
                className="inline-block border border-light-primary px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest text-light-on-surface hover:bg-light-surface-secondary transition-colors"
              >
                Read Frequently Asked Questions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
