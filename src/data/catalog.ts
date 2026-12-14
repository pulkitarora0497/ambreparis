import rawProducts from "./products.json";
import type { BagStyleSlug, CategorySlug, Product } from "@/types/product";

const products: Product[] = rawProducts as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsByBagStyle(style: BagStyleSlug): Product[] {
  return products.filter((p) => p.category === "women-bags" && p.bagStyle === style);
}

export function getBestSellers(limit = 4): Product[] {
  return products.filter((p) => p.bestseller).slice(0, limit);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameStyle = product.bagStyle
    ? products.filter(
        (p) => p.id !== product.id && p.bagStyle === product.bagStyle
      )
    : [];
  const sameCategory = products.filter(
    (p) =>
      p.id !== product.id &&
      p.category === product.category &&
      !sameStyle.some((s) => s.id === p.id)
  );
  return [...sameStyle, ...sameCategory].slice(0, limit);
}

export interface BagStyleDirectoryEntry {
  slug: BagStyleSlug;
  name: string;
  subtitle: string;
  editionCountLabel: string;
  price: number;
  mrp: number;
  image: string;
  href: string;
}

export const BAG_STYLES_DIRECTORY: BagStyleDirectoryEntry[] = [
  {
    slug: "laptop-tote",
    name: "Laptop Tote (MacBook Air)",
    subtitle: 'Padded 14" MacBook Air carry',
    editionCountLabel: "5 Editions",
    price: 999,
    mrp: 1999,
    image: "/products/laptop-tote-indigo-diamond.jpg",
    href: "/collections/women-bags/laptop-tote",
  },
  {
    slug: "long-tote",
    name: "Long Tote",
    subtitle: '13" × 14" vertical silhouette',
    editionCountLabel: "11 Editions",
    price: 999,
    mrp: 1999,
    image: "/products/long-tote-midnight-chevron-ikat.jpg",
    href: "/collections/women-bags/long-tote",
  },
  {
    slug: "pocket-wallet",
    name: "Pocket Wallet",
    subtitle: "Slim zip-around organizer",
    editionCountLabel: "9 Editions",
    price: 499,
    mrp: 999,
    image: "/products/pocket-wallet-kilim-diamond.jpg",
    href: "/collections/women-bags/pocket-wallet",
  },
  {
    slug: "3-partition-tote",
    name: "3 Partition Tote",
    subtitle: "3-compartment structured organizer",
    editionCountLabel: "13 Editions",
    price: 999,
    mrp: 1999,
    image: "/products/3pt-midnight-herringbone.jpg",
    href: "/collections/women-bags/3-partition-tote",
  },
  {
    slug: "sling-handbag",
    name: "Sling Handbag",
    subtitle: "Shoulder & detachable sling strap",
    editionCountLabel: "8 Editions",
    price: 999,
    mrp: 1999,
    image: "/products/sling-royal-teal-ikat.jpg",
    href: "/collections/women-bags/sling-handbag",
  },
  {
    slug: "mini-duffle-sling",
    name: "Mini Duffle Sling",
    subtitle: '8.5" × 6" × 3" flap crossbody',
    editionCountLabel: "7 Editions",
    price: 999,
    mrp: 1999,
    image: "/products/duffle-navy-chevron.jpg",
    href: "/collections/women-bags/mini-duffle-sling",
  },
];

export const UPCOMING_BAG_STYLES = [
  {
    id: "vanity-sling",
    name: "Vanity Sling",
    description: "Structured compact vanity silhouette",
  },
  {
    id: "flap-sling",
    name: "Flap Sling",
    description: "Everyday fold-over crossbody",
  },
  {
    id: "pouch",
    name: "Pouch",
    description: "Woven jacquard zip organizer",
  },
];
