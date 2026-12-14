import Image from "next/image";
import React from "react";
import { Plus } from "lucide-react";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ViewListTracker } from "@/components/ViewListTracker";
import { getProductsByCategory } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pure Linen Shirt (60 LEA) Collection | AMBRÉ",
  description:
    "Breathable unisex 60 LEA pure linen shirts crafted from organically sourced flax. Available in Ivory, Warm Sand, Charcoal, and Sage Olive across S–XXL.",
  path: "/collections/shirts",
  image: "/images/hero-shirts-group.jpg",
});

const SHIRT_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-shirts-group.jpg",
    alt: "AMBRÉ unisex 60 LEA pure linen shirts",
  },
  {
    src: "/products/shirt-ivory-model.jpg",
    alt: "AMBRÉ draped ivory pure linen shirt",
  },
  {
    src: "/products/shirt-linen-weave.jpg",
    alt: "AMBRÉ pure 60 LEA linen weave",
  },
  {
    src: "/products/shirt-ivory.png",
    alt: "AMBRÉ ivory shirt edition",
  },
];

export default function ShirtsCollectionPage() {
  const shirts = getProductsByCategory("shirts");

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pure Linen Shirt (60 LEA)", path: "/collections/shirts" },
        ])}
      />
      <ViewListTracker
        listName="Pure Linen Shirts Collection"
        products={shirts}
        categoryName="Pure Linen Shirt (60 LEA)"
      />

      <HeroCarousel
        slides={SHIRT_HERO_SLIDES}
        eyebrow="60 LEA Pure Linen · Unisex"
        heading="Luxury in Every Thread."
        headingAs="h1"
        description="Breathable long-staple flax tailored for Indian weather and effortless daily wear."
        primaryCta={{ label: "Shop Shirts", href: "#shirts-grid" }}
      />

      {/* Shirts Grid */}
      <section id="shirts-grid" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline pb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
                Premium Comfort Without the Premium Price Tag
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Pure Linen Shirt (60 LEA)
              </h2>
            </div>
            <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface tabular-nums">
              {shirts.length} Editions
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {shirts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listName="Pure Linen Shirts Collection"
                showCategoryBadge={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Fabric Education & Honest Comparison Table */}
      <section className="bg-light-surface-secondary border-y border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-section-sm">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden aspect-[4/3] bg-light-surface-container mb-gutter-lg">
                <Image
                  src="/products/shirt-linen-weave.jpg"
                  alt="Close-up of AMBRÉ 60 LEA pure linen fabric weave"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
                Fabric Education
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                WHY PURE LINEN (60 LEA) MAKES SENSE FOR EVERYDAY WEAR.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <div className="border-t border-outline-strong pt-gutter-md">
                <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                  1. Breathable Comfort
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Natural hollow flax fibers allow steady airflow and quick moisture release in warm climates.
                </p>
              </div>
              <div className="border-t border-outline-strong pt-gutter-md">
                <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                  2. Lightweight Feel
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Designed to feel comfortable and relaxed throughout the day.
                </p>
              </div>
              <div className="border-t border-outline-strong pt-gutter-md">
                <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                  3. Organically Sourced Linen
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Crafted with organically sourced linen and responsible material sourcing.
                </p>
              </div>
              <div className="border-t border-outline-strong pt-gutter-md">
                <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                  4. Practical Everyday Care
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted">
                  A practical option for regular wear, with clear gentle wash and care instructions.
                </p>
              </div>
              <div className="sm:col-span-2 border-t border-outline-strong pt-gutter-md">
                <h3 className="font-label text-label-lg uppercase tracking-wider text-light-on-surface mb-gutter-xs">
                  5. Smarter Everyday Value
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted">
                  Pure 60 LEA linen woven from long-staple flax delivers natural breathability, refined drape, and lasting everyday structure without traditional boutique markups.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-light-surface border border-light-outline overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline bg-light-surface-container">
                  <th className="p-gutter-md lg:p-gutter-lg font-label text-label-md uppercase tracking-widest text-light-on-surface">
                    Feature
                  </th>
                  <th className="p-gutter-md lg:p-gutter-lg font-label text-label-md uppercase tracking-widest text-champagne-dark">
                    AMBRÉ Pure Linen (60 LEA)
                  </th>
                  <th className="p-gutter-md lg:p-gutter-lg font-label text-label-md uppercase tracking-widest text-light-on-surface">
                    Traditional Boutique 60 Lea
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline font-body text-body-md">
                <tr>
                  <td className="p-gutter-md lg:p-gutter-lg font-medium text-light-on-surface">
                    Comfort
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface">
                    Everyday comfort
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface-muted">
                    Premium linen feel
                  </td>
                </tr>
                <tr>
                  <td className="p-gutter-md lg:p-gutter-lg font-medium text-light-on-surface">
                    Texture
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface">
                    Crisp 60 LEA pure linen weave
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface-muted">
                    Distinctive linen texture
                  </td>
                </tr>
                <tr>
                  <td className="p-gutter-md lg:p-gutter-lg font-medium text-light-on-surface">
                    Daily wear
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface">
                    Practical everyday option
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface-muted">
                    Occasional luxury pricing
                  </td>
                </tr>
                <tr>
                  <td className="p-gutter-md lg:p-gutter-lg font-medium text-light-on-surface">
                    Value
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface">
                    Direct atelier pricing (₹1,490)
                  </td>
                  <td className="p-gutter-md lg:p-gutter-lg text-light-on-surface-muted">
                    Generally higher retail markup
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Size Guide & Care */}
      <section className="bg-light-surface py-section-md">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-3xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-xl">
              Size, Care &amp; FAQs
            </h2>
            <div className="border-t border-light-outline">
              <details className="group border-b border-light-outline" open>
                <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Washing &amp; Care Guide
                  </span>
                  <Plus className="w-5 h-5 group-open:rotate-45 transition-transform duration-state-change" strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <div className="pb-gutter-lg">
                  <p className="font-body text-body-md text-light-on-surface-muted">
                    Machine wash cold on a gentle cycle with mild detergent. Line dry in shade and steam or iron on medium while slightly damp.
                  </p>
                </div>
              </details>
              <details className="group border-b border-light-outline">
                <summary className="flex items-center justify-between py-gutter-lg cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Size &amp; Fit Guidance
                  </span>
                  <Plus className="w-5 h-5 group-open:rotate-45 transition-transform duration-state-change" strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <div className="pb-gutter-lg">
                  <p className="font-body text-body-md text-light-on-surface-muted">
                    Tailored for a relaxed, unisex everyday silhouette across S, M, L, XL, and XXL. Choose your true size for a clean drape, or size up if you prefer extra room.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
