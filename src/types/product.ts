export type CategorySlug =
  | "perfumes"
  | "shirts"
  | "wallets"
  | "women-bags";

export type BagStyleSlug =
  | "laptop-tote"
  | "long-tote"
  | "pocket-wallet"
  | "3-partition-tote"
  | "sling-handbag"
  | "mini-duffle-sling";

export interface ProductVariant {
  id: string;
  label: string;
  subLabel?: string;
  colorHex?: string;
  image?: string;
  sizes?: string[];
  price?: number;
  mrp?: number;
  availability: "in_stock" | "out_of_stock";
}

export interface FragranceNotes {
  top: string[];
  mid: string[];
  base: string[];
  topDescription?: string;
  midDescription?: string;
  baseDescription?: string;
}

export interface ProductSpecs {
  dimensions?: string;
  capacity?: string;
  materials?: string;
  care?: string;
  notes?: string;
  fragranceNotes?: FragranceNotes;
  compartments?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  mrp: number;
  images: string[];
  category: CategorySlug;
  categoryLabel: string;
  bagStyle?: BagStyleSlug;
  bagStyleLabel?: string;
  tags: string[];
  featured: boolean;
  bestseller: boolean;
  availability: "in_stock" | "out_of_stock";
  variants?: ProductVariant[];
  specs?: ProductSpecs;
  seoTitle: string;
  seoDescription: string;
  altText: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  variantId?: string;
  variantLabel: string;
  size?: string;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
  altText: string;
}

export interface CheckoutFormData {
  fullName: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  orderNote?: string;
}

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}
