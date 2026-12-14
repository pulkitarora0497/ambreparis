import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/format";
import type { Product } from "@/types/product";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image = "/images/hero-flagship.jpg",
  noIndex = false,
}: BuildMetadataArgs): Metadata {
  const canonical = `${SITE_CONFIG.siteUrl}${path === "/" ? "" : path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_CONFIG.siteUrl}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.brandFullName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.brandFullName,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/ambre-logo.png`,
    email: SITE_CONFIG.supportEmail,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${SITE_CONFIG.whatsappNumber}`,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandFullName,
    url: SITE_CONFIG.siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.siteUrl}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function productJsonLd(product: Product) {
  const productUrl = `${SITE_CONFIG.siteUrl}/products/${product.slug}`;
  const availabilityUrl =
    product.availability === "in_stock"
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images.map((img) => `${SITE_CONFIG.siteUrl}${img}`),
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    category: product.bagStyleLabel
      ? `${product.categoryLabel} > ${product.bagStyleLabel}`
      : product.categoryLabel,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: SITE_CONFIG.currency,
      price: product.price,
      availability: availabilityUrl,
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.brandName,
      },
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
