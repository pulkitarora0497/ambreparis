import { SITE_CONFIG } from "@/lib/format";
import type { CartItem, ConsentPreferences, Product } from "@/types/product";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

function isPlaceholderId(id: string): boolean {
  return !id || id.includes("XXXX") || /^0+$/.test(id);
}

export function hasConfiguredGTM(): boolean {
  return !isPlaceholderId(GTM_ID);
}

function getStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("ambre_consent_v1");
    return raw ? (JSON.parse(raw) as ConsentPreferences) : null;
  } catch {
    return null;
  }
}

export function isAnalyticsAllowed(): boolean {
  const consent = getStoredConsent();
  return consent ? Boolean(consent.analytics) : true;
}

export function isMarketingAllowed(): boolean {
  const consent = getStoredConsent();
  return consent ? Boolean(consent.marketing) : true;
}

export function initConsentModeDefault(): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args as unknown as Record<string, unknown>);
  }
  window.gtag = window.gtag || gtag;
  window.gtag("consent", "default", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
    functionality_storage: "granted",
    security_storage: "granted",
  });
}

export function updateConsentMode(prefs: ConsentPreferences): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const state = {
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
    analytics_storage: prefs.analytics ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  };
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", state);
  }
  window.dataLayer.push({
    event: "consent_update",
    consent_analytics: prefs.analytics,
    consent_marketing: prefs.marketing,
  });
}

function pushDataLayer(payload: Record<string, unknown>, isEcommerce = false): void {
  if (typeof window === "undefined") return;
  // Do not fire non-essential tracking events before user consent
  if (!isAnalyticsAllowed() && !isMarketingAllowed()) return;

  window.dataLayer = window.dataLayer || [];
  if (isEcommerce) {
    // Clear previous ecommerce object before pushing a new ecommerce event
    window.dataLayer.push({ ecommerce: null });
  }
  window.dataLayer.push({
    ...payload,
    consent_analytics: isAnalyticsAllowed(),
    consent_marketing: isMarketingAllowed(),
  });
}

function mapProductToGA4Item(product: Product, quantity = 1, variantLabel?: string) {
  return {
    item_id: product.id,
    item_name: product.name,
    item_brand: SITE_CONFIG.brandName,
    item_category: product.categoryLabel,
    item_category2: product.bagStyleLabel || undefined,
    item_variant: variantLabel || product.shortDescription,
    price: product.price,
    quantity,
  };
}

function mapCartItemToGA4Item(item: CartItem) {
  return {
    item_id: item.productId,
    item_name: item.name,
    item_brand: SITE_CONFIG.brandName,
    item_category: item.categoryLabel,
    item_variant: [item.variantLabel, item.size].filter(Boolean).join(" · "),
    price: item.price,
    quantity: item.quantity,
  };
}

export function trackPageView(url: string, title: string): void {
  pushDataLayer({
    event: "page_view",
    page_location: url,
    page_title: title,
    meta_event: "PageView",
  });
}

export function trackViewItemList(listName: string, products: Product[], categoryName?: string): void {
  if (!products.length) return;
  const items = products.slice(0, 24).map((p, idx) => ({
    ...mapProductToGA4Item(p, 1),
    index: idx,
  }));
  const value = products.reduce((sum, p) => sum + p.price, 0);

  pushDataLayer(
    {
      event: "view_item_list",
      ecommerce: {
        item_list_name: listName,
        currency: SITE_CONFIG.currency,
        value,
        items,
      },
      meta_event: categoryName ? "ViewCategory" : undefined,
      meta_params: categoryName
        ? {
            content_category: categoryName,
            content_ids: products.slice(0, 24).map((p) => p.id),
            content_type: "product",
            currency: SITE_CONFIG.currency,
          }
        : undefined,
    },
    true
  );
}

export function trackSelectItem(listName: string, product: Product): void {
  pushDataLayer(
    {
      event: "select_item",
      ecommerce: {
        item_list_name: listName,
        currency: SITE_CONFIG.currency,
        value: product.price,
        items: [mapProductToGA4Item(product, 1)],
      },
    },
    true
  );
}

export function trackViewItem(product: Product): void {
  pushDataLayer(
    {
      event: "view_item",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value: product.price,
        items: [mapProductToGA4Item(product, 1)],
      },
      meta_event: "ViewContent",
      meta_params: {
        content_ids: [product.id],
        content_name: product.name,
        content_category: product.categoryLabel,
        content_type: "product",
        value: product.price,
        currency: SITE_CONFIG.currency,
        contents: [{ id: product.id, quantity: 1, item_price: product.price }],
      },
    },
    true
  );
}

export function trackAddToCart(item: CartItem): void {
  const value = item.price * item.quantity;
  pushDataLayer(
    {
      event: "add_to_cart",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value,
        items: [mapCartItemToGA4Item(item)],
      },
      meta_event: "AddToCart",
      meta_params: {
        content_ids: [item.productId],
        content_name: item.name,
        content_category: item.categoryLabel,
        content_type: "product",
        value,
        currency: SITE_CONFIG.currency,
        contents: [
          {
            id: item.productId,
            quantity: item.quantity,
            item_price: item.price,
          },
        ],
      },
    },
    true
  );
}

export function trackRemoveFromCart(item: CartItem): void {
  const value = item.price * item.quantity;
  pushDataLayer(
    {
      event: "remove_from_cart",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value,
        items: [mapCartItemToGA4Item(item)],
      },
    },
    true
  );
}

export function trackViewCart(items: CartItem[]): void {
  const value = items.reduce((s, i) => s + i.price * i.quantity, 0);
  pushDataLayer(
    {
      event: "view_cart",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value,
        items: items.map(mapCartItemToGA4Item),
      },
    },
    true
  );
}

export function trackBeginCheckout(items: CartItem[]): void {
  if (!items.length) return;
  const value = items.reduce((s, i) => s + i.price * i.quantity, 0);
  pushDataLayer(
    {
      event: "begin_checkout",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value,
        items: items.map(mapCartItemToGA4Item),
      },
      meta_event: "InitiateCheckout",
      meta_params: {
        content_ids: items.map((i) => i.productId),
        content_type: "product",
        value,
        currency: SITE_CONFIG.currency,
        num_items: items.reduce((s, i) => s + i.quantity, 0),
        contents: items.map((i) => ({
          id: i.productId,
          quantity: i.quantity,
          item_price: i.price,
        })),
      },
    },
    true
  );
}

export function trackAddShippingInfo(items: CartItem[]): void {
  if (!items.length) return;
  const value = items.reduce((s, i) => s + i.price * i.quantity, 0);
  // Strictly non-PII: never send customer names, phone numbers, or street addresses
  pushDataLayer(
    {
      event: "add_shipping_info",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value,
        shipping_tier: "Complimentary Express",
        items: items.map(mapCartItemToGA4Item),
      },
    },
    true
  );
}

export function trackGenerateLead(items: CartItem[]): void {
  if (!items.length) return;
  const value = items.reduce((s, i) => s + i.price * i.quantity, 0);
  // Note: We track generate_lead / Lead for WhatsApp checkout initiation, never a false purchase event
  pushDataLayer(
    {
      event: "generate_lead",
      ecommerce: {
        currency: SITE_CONFIG.currency,
        value,
        lead_source: "whatsapp_checkout",
        items: items.map(mapCartItemToGA4Item),
      },
      meta_event: "Lead",
      meta_params: {
        content_ids: items.map((i) => i.productId),
        content_name: "WhatsApp Order Enquiry",
        content_type: "product",
        value,
        currency: SITE_CONFIG.currency,
        contents: items.map((i) => ({
          id: i.productId,
          quantity: i.quantity,
          item_price: i.price,
        })),
      },
    },
    true
  );
}
