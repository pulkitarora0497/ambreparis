import Link from "next/link";
import React from "react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page Not Found | AMBRÉ",
  description: "The requested page could not be found on AMBRÉ.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="flex-1 bg-light-surface py-section-lg">
      <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
        <div className="max-w-xl mx-auto text-center border border-light-outline bg-light-surface-secondary p-gutter-xl lg:p-section-md flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark">
            404 · Page Not Found
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            This page is no longer in our atelier.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted">
            The link you followed may be outdated or the edition has moved. Continue exploring our curated collections below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <Link
              href="/"
              className="bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-champagne-dark transition-colors"
            >
              Return Home
            </Link>
            <Link
              href="/products"
              className="border border-light-primary text-light-on-surface px-gutter-xl py-gutter-md font-label text-label-md uppercase tracking-widest hover:bg-light-surface transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
