import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";
import { RefreshCw, Ruler, ShieldCheck, Truck } from "lucide-react";
import { BagStyleSwitcher } from "@/components/BagStyleSwitcher";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { ViewListTracker } from "@/components/ViewListTracker";
import { BAG_STYLES_DIRECTORY, getProductsByBagStyle } from "@/data/catalog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import type { BagStyleSlug } from "@/types/product";

interface StyleConfig {
  eyebrow: string;
  title: string;
  trustBadge: string;
  heroTitle: string;
  heroDescription: string;
  heroSlides: HeroSlide[];
  craftEyebrow: string;
  craftHeading: string;
  craftDescription: string;
  craftDetails: { title: string; image: string; alt: string; text?: string }[];
}

const STYLE_CONFIGS: Record<BagStyleSlug, StyleConfig> = {
  "laptop-tote": {
    eyebrow: "Women's Bags / Work & Travel",
    title: "Laptop Tote (MacBook Air)",
    trustBadge: "Fits MacBook Air",
    heroTitle: "MacBook Air Organization.",
    heroDescription:
      "2 main zipper compartments, 2 slip pockets for phone & AirPods, plus inner & rear zip pockets.",
    heroSlides: [
      {
        src: "/products/laptop-tote-indigo-diamond.jpg",
        alt: "AMBRÉ Indigo and Teal Diamond Laptop Tote for MacBook Air",
      },
      {
        src: "/products/laptop-tote-royal-damask.jpg",
        alt: "AMBRÉ Royal Damask Laptop Tote",
      },
      {
        src: "/products/laptop-tote-turquoise-botanical.jpg",
        alt: "AMBRÉ Turquoise Botanical Laptop Tote",
      },
      {
        src: "/products/laptop-tote-blossom-meadow.jpg",
        alt: "AMBRÉ Blossom Meadow Laptop Tote",
      },
    ],
    craftEyebrow: "Tailored For Work",
    craftHeading: "Inside & Base Construction",
    craftDescription:
      "Built to carry your MacBook Air, charger, notebook, and daily essentials with a reinforced vegan leather base and protective metal rivets.",
    craftDetails: [
      {
        title: "2 Main Zippers & Slip Pockets",
        image: "/products/laptop-tote-inside-detail.jpg",
        alt: "Inside zipper pocket, 2 main zipper pockets, and 2 slip pockets",
        text: "Dual main compartments, 2 slip pockets for mobile and AirPods, plus an inside zipper pocket.",
      },
      {
        title: "Leather Base & Metal Rivets",
        image: "/products/laptop-tote-base-detail.jpg",
        alt: "Leather base with 4 metal rivets for support",
        text: "Structured diagonal leatherette lower panel with 4 brass rivets for upright support.",
      },
    ],
  },
  "long-tote": {
    eyebrow: "Women's Bags / Tall Silhouette",
    title: "Long Tote",
    trustBadge: '14-Inch Tall Carry',
    heroTitle: '13" × 14" Tall Proportions.',
    heroDescription:
      "Golden-finish dual zip compartments, interior zip pocket, rear quick-access pocket, and structured tan leatherette base.",
    heroSlides: [
      {
        src: "/products/long-tote-midnight-chevron-ikat.jpg",
        alt: "AMBRÉ Midnight Chevron Ikat Long Tote",
      },
      {
        src: "/products/tote-aztec-heritage.jpg",
        alt: "AMBRÉ Aztec Heritage Tote",
      },
      {
        src: "/products/long-tote-royal-medallion.jpg",
        alt: "AMBRÉ Royal Medallion Long Tote",
      },
      {
        src: "/products/tote-open-detail.jpg",
        alt: "AMBRÉ Long Tote Dual Zip Interior",
      },
    ],
    craftEyebrow: "Craft & Capacity",
    craftHeading: "Built for Everyday Organization",
    craftDescription:
      "Every AMBRÉ Long Tote features golden-finish dual zip compartments, an interior zip pocket, rear quick-access pocket, and a structured tan leatherette base.",
    craftDetails: [
      {
        title: "Dual Zip Interior",
        image: "/products/tote-open-detail.jpg",
        alt: "Open view showing golden finish zippers and inside zip pocket",
      },
      {
        title: "Rear Zip Pocket",
        image: "/products/long-tote-back-detail.jpg",
        alt: "Backside view with quick access zip pocket",
      },
      {
        title: "Side Profile & Capacity",
        image: "/products/tote-side-detail.jpg",
        alt: "Side view of AMBRÉ Long Tote",
      },
      {
        title: '13" × 14" × 3.25" Proportions',
        image: "/products/long-tote-dimensions-detail.png",
        alt: "Dimensions 13 inch top width, 14 inch height, 3.25 inch base depth",
      },
    ],
  },
  "pocket-wallet": {
    eyebrow: "Women's Bags / Compact Essentials",
    title: "Pocket Wallet",
    trustBadge: "6 Card Slots + ID",
    heroTitle: "Compact Form, Full Organization.",
    heroDescription:
      "Zip-around coin and note compartment paired with a snap-tab interior holding 6 card slots and a clear ID window.",
    heroSlides: [
      {
        src: "/products/pocket-wallet-kilim-diamond.jpg",
        alt: "AMBRÉ Kilim Diamond Pocket Wallet",
      },
      {
        src: "/products/pocket-wallet-crimson-heritage.jpg",
        alt: "AMBRÉ Crimson Heritage Pocket Wallet",
      },
      {
        src: "/products/pocket-wallet-open-detail.jpg",
        alt: "AMBRÉ Pocket Wallet 6 Card Slots and ID Window",
      },
      {
        src: "/products/pocket-wallet-in-pocket-detail.jpg",
        alt: "AMBRÉ Pocket Wallet in Back Pocket",
      },
    ],
    craftEyebrow: "Craft & Capacity",
    craftHeading: "Compact Form, Full Organization",
    craftDescription:
      "Each AMBRÉ Pocket Wallet pairs a zip-around coin and note compartment with a snap-tab interior holding 6 card slots and a clear ID window.",
    craftDetails: [
      {
        title: "6 Card Slots & ID Window",
        image: "/products/pocket-wallet-open-detail.jpg",
        alt: "Open wallet showing 6 card slots, clear ID window, and snap closure",
      },
      {
        title: "Pocket-Sized Fit",
        image: "/products/pocket-wallet-in-pocket-detail.jpg",
        alt: "Pocket wallet sliding into denim back pocket",
      },
      {
        title: "Everyday Compact Carry",
        image: "/products/pocket-wallet-in-hand-detail.jpg",
        alt: "Palm-sized zip-around wallet in hand",
      },
    ],
  },
  "3-partition-tote": {
    eyebrow: "Women's Bags / Structured Organizer",
    title: "3 Partition Tote",
    trustBadge: "3-Compartment Layout",
    heroTitle: "Three-Section Everyday Order.",
    heroDescription:
      "Three dedicated compartments with a central zip divider, exterior rear zip pocket, and structured tan leatherette base.",
    heroSlides: [
      {
        src: "/products/3pt-midnight-herringbone.jpg",
        alt: "AMBRÉ Midnight Herringbone 3 Partition Tote",
      },
      {
        src: "/products/3pt-crimson-kilim-ikat.jpg",
        alt: "AMBRÉ Crimson Kilim Ikat 3 Partition Tote",
      },
      {
        src: "/products/3pt-indigo-kantha-band.jpg",
        alt: "AMBRÉ Indigo Kantha Band 3 Partition Tote",
      },
      {
        src: "/products/3pt-open-detail.jpg",
        alt: "AMBRÉ 3 Partition Tote Triple Compartment Open View",
      },
    ],
    craftEyebrow: "Craft & Capacity",
    craftHeading: "Three-Section Everyday Order",
    craftDescription:
      "Every AMBRÉ 3 Partition Tote is engineered with three dedicated compartments, a central zip divider, an exterior rear zip pocket, and a structured tan leatherette base.",
    craftDetails: [
      {
        title: "3-Partition Interior",
        image: "/products/3pt-open-detail.jpg",
        alt: "Open view showing 3 partitioned compartments",
      },
      {
        title: "Rear Zip Pocket",
        image: "/products/3pt-back-detail.jpg",
        alt: "Backside view with quick-access zip pocket",
      },
      {
        title: "Tan Leatherette Base",
        image: "/products/3pt-bottom-detail.jpg",
        alt: "Bottom view showing tan leatherette base",
      },
      {
        title: "Twin Shoulder Straps",
        image: "/products/3pt-straps-detail.jpg",
        alt: "Angled carry view showing twin tan shoulder straps",
      },
    ],
  },
  "sling-handbag": {
    eyebrow: "Women's Bags / Convertible Carry",
    title: "Sling Handbag",
    trustBadge: "Detachable Sling Strap",
    heroTitle: "Convertible Shoulder & Crossbody Carry.",
    heroDescription:
      "Tan leatherette side panels, detachable adjustable sling strap, double zip compartments, and wipe-clean base.",
    heroSlides: [
      {
        src: "/products/sling-royal-teal-ikat.jpg",
        alt: "AMBRÉ Royal Teal Ikat Sling Handbag",
      },
      {
        src: "/products/sling-taupe-botanical-leaf.jpg",
        alt: "AMBRÉ Taupe Botanical Leaf Sling Handbag",
      },
      {
        src: "/products/sling-emerald-poppy-floral.jpg",
        alt: "AMBRÉ Emerald Poppy Floral Sling Handbag",
      },
      {
        src: "/products/sling-open-detail.jpg",
        alt: "AMBRÉ Sling Handbag Double Zip Compartment Open View",
      },
    ],
    craftEyebrow: "Craft & Capacity",
    craftHeading: "Convertible Shoulder & Crossbody Carry",
    craftDescription:
      "Each AMBRÉ Sling Handbag pairs tan leatherette side panels with a detachable adjustable sling strap, double zip compartments, a quick-access rear pocket, and an easy-clean leatherette base.",
    craftDetails: [
      {
        title: "On-Shoulder Proportions",
        image: "/products/sling-model-detail.jpg",
        alt: "Model carrying AMBRÉ Taupe Botanical Leaf Sling Handbag",
      },
      {
        title: "Double Zip Compartment",
        image: "/products/sling-open-detail.jpg",
        alt: "Opening details showing double zip compartment and detachable sling strap",
      },
      {
        title: "Rear Quick-Access Zip",
        image: "/products/sling-back-detail.jpg",
        alt: "Backside details showing zip pocket for quick access",
      },
      {
        title: "Wipe-Clean Leather Base",
        image: "/products/sling-bottom-detail.jpg",
        alt: "Bottom details showing leatherette base for easy cleaning",
      },
    ],
  },
  "mini-duffle-sling": {
    eyebrow: "Women's Bags / Flap Crossbody",
    title: "Mini Duffle Sling",
    trustBadge: '8.5" × 6" × 3" Compact',
    heroTitle: "Compact Form, Double Zip Order.",
    heroDescription:
      "Structured espresso-piped envelope flap with two full-length zip compartments and adjustable crossbody strap.",
    heroSlides: [
      {
        src: "/products/duffle-navy-chevron.jpg",
        alt: "AMBRÉ Navy Chevron Mini Duffle Sling",
      },
      {
        src: "/products/duffle-crimson-kilim-ikat.jpg",
        alt: "AMBRÉ Crimson Kilim Ikat Mini Duffle Sling",
      },
      {
        src: "/products/duffle-heritage-ribbon-stripe.jpg",
        alt: "AMBRÉ Heritage Ribbon Stripe Mini Duffle Sling",
      },
      {
        src: "/products/duffle-open-detail.jpg",
        alt: "AMBRÉ Mini Duffle Sling Double Zip Compartment Open View",
      },
    ],
    craftEyebrow: "Craft & Capacity",
    craftHeading: "Compact Form, Double Zip Order",
    craftDescription:
      "Measuring 8.5 × 6 × 3 inches, the AMBRÉ Mini Duffle Sling pairs a structured espresso-piped envelope flap with two full-length zip compartments, a rear slip pocket, and an adjustable crossbody strap.",
    craftDetails: [
      {
        title: "Double Zip Interior",
        image: "/products/duffle-open-detail.jpg",
        alt: "Open view showing double zip compartment",
      },
      {
        title: "Rear & Strap Buckle",
        image: "/products/duffle-back-detail.jpg",
        alt: "Backside view with adjustable crossbody strap",
      },
      {
        title: "3-Inch Twin-Zip Gusset",
        image: "/products/duffle-side-detail.jpg",
        alt: "Side view showing 3 inch gusset and twin golden zippers",
      },
      {
        title: '8.5" × 6" × 3" Size Guide',
        image: "/products/duffle-dimensions-detail.jpg",
        alt: "Product size guide 8.5 inch width, 6 inch height, 3 inch depth",
      },
    ],
  },
};

export function generateStaticParams() {
  return BAG_STYLES_DIRECTORY.map((s) => ({ style: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ style: string }>;
}): Promise<Metadata> {
  const { style } = await params;
  const config = STYLE_CONFIGS[style as BagStyleSlug];
  if (!config) {
    return buildMetadata({
      title: "Women's Bags | AMBRÉ",
      description: "Artisan woven jacquard women's bags by AMBRÉ.",
      path: "/collections/women-bags",
    });
  }
  return buildMetadata({
    title: `${config.title} — Women's Bags | AMBRÉ`,
    description: `${config.heroDescription} Explore all ${config.title} editions with free shipping and 1-year warranty.`,
    path: `/collections/women-bags/${style}`,
    image: config.heroSlides[0].src,
  });
}

export default async function BagStylePage({
  params,
}: {
  params: Promise<{ style: string }>;
}) {
  const { style } = await params;
  const config = STYLE_CONFIGS[style as BagStyleSlug];
  if (!config) notFound();

  const products = getProductsByBagStyle(style as BagStyleSlug);

  return (
    <main className="flex-1">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Women's Bags", path: "/collections/women-bags" },
          { name: config.title, path: `/collections/women-bags/${style}` },
        ])}
      />
      <ViewListTracker
        listName={`Women's Bags - ${config.title}`}
        products={products}
        categoryName={config.title}
      />

      <HeroCarousel
        slides={config.heroSlides}
        eyebrow={config.eyebrow}
        heading={config.heroTitle}
        headingAs="h2"
        description={config.heroDescription}
        primaryCta={{ label: `Shop ${config.title}`, href: "#editions-grid" }}
      />

      {/* Trust Strip */}
      <section className="bg-light-surface-secondary border-b border-light-outline">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg py-gutter-md">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <Truck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                Free Shipping
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <RefreshCw className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                7 Day Free Replacement
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <ShieldCheck className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                1-Year Free Warranty
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Ruler className="w-4 h-4 text-champagne-dark shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-body text-body-sm text-light-on-surface">
                {config.trustBadge}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editions Grid */}
      <section id="editions-grid" className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-xl border-b border-light-outline pb-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-sm">
                {config.eyebrow}
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {config.title}
              </h1>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
              <BagStyleSwitcher currentStyle={style} />
              <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface shrink-0 tabular-nums">
                {products.length} Editions
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-xl items-stretch">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                listName={`Women's Bags - ${config.title}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Craft & Capacity Details */}
      <section className="bg-light-surface-secondary border-t border-light-outline py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-page-margin lg:px-page-margin-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-dark block mb-gutter-xs">
              {config.craftEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm">
              {config.craftHeading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted">
              {config.craftDescription}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              config.craftDetails.length >= 4
                ? "lg:grid-cols-4"
                : config.craftDetails.length === 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2"
            } gap-gutter-lg`}
          >
            {config.craftDetails.map((detail) => (
              <div
                key={detail.title}
                className="bg-light-surface border border-light-outline p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="relative aspect-square bg-light-surface-secondary overflow-hidden">
                  <Image
                    src={detail.image}
                    alt={detail.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {detail.title}
                </h3>
                {detail.text && (
                  <p className="font-body text-body-sm text-light-on-surface-muted">
                    {detail.text}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
