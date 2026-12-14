# Google Tag Manager (GTM), GA4 & Meta Pixel Setup Guide

This application pushes structured `dataLayer` events from `src/lib/analytics.ts` and loads GTM (`NEXT_PUBLIC_GTM_ID`) only after the visitor grants analytics or marketing consent via the Consent Banner, while honoring Google Consent Mode v2 (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`).

Do not install standalone GA4 or Meta Pixel snippets in `layout.tsx` if you configure them inside GTM, so neither tag fires twice.

---

## 1. Container & Environment Setup

1. Create a **Web** container in Google Tag Manager (`https://tagmanager.google.com`).
2. Copy the Container ID (`GTM-XXXXXXX`) into `.env.local` (or hosting environment variables) as:
   ```env
   NEXT_PUBLIC_GTM_ID=GTM-YOUR_ID
   ```
3. Enable **Consent Overview** in GTM (`Admin -> Container Settings -> Enable consent overview`).

---

## 2. Required Data Layer Variables

Create the following **Data Layer Variable** entries in GTM (`Variables -> User-Defined Variables -> New`):

| GTM Variable Name | Data Layer Variable Name | Notes |
|---|---|---|
| `DLV - ecommerce` | `ecommerce` | Used by GA4 Ecommerce tags |
| `DLV - ecommerce.currency` | `ecommerce.currency` | Always `INR` |
| `DLV - ecommerce.value` | `ecommerce.value` | Numeric total/item value |
| `DLV - ecommerce.items` | `ecommerce.items` | GA4 items array |
| `DLV - ecommerce.item_list_name` | `ecommerce.item_list_name` | List attribution |
| `DLV - ecommerce.shipping_tier` | `ecommerce.shipping_tier` | Non-PII shipping tier |
| `DLV - page_location` | `page_location` | Route URL |
| `DLV - page_title` | `page_title` | Document title |
| `DLV - meta_event` | `meta_event` | Meta standard/custom event name |
| `DLV - meta_params.content_ids` | `meta_params.content_ids` | Array of product IDs |
| `DLV - meta_params.content_name` | `meta_params.content_name` | Product/lead name |
| `DLV - meta_params.content_type` | `meta_params.content_type` | `product` |
| `DLV - meta_params.content_category` | `meta_params.content_category` | Category label |
| `DLV - meta_params.value` | `meta_params.value` | Event value in INR |
| `DLV - meta_params.currency` | `meta_params.currency` | `INR` |
| `DLV - meta_params.contents` | `meta_params.contents` | `[{ id, quantity, item_price }]` |

---

## 3. Required Triggers

| Trigger Name | Trigger Type | Event Name / Condition |
|---|---|---|
| `Consent Init` | Consent Initialization - All Pages | Built-in |
| `CE - page_view` | Custom Event | `page_view` |
| `CE - GA4 Ecommerce` | Custom Event (Use regex matching) | `^(view_item_list\|select_item\|view_item\|add_to_cart\|remove_from_cart\|view_cart\|begin_checkout\|add_shipping_info\|generate_lead)$` |
| `CE - Meta Standard Events` | Custom Event (Use regex matching) | `^(view_item\|add_to_cart\|begin_checkout\|generate_lead)$` |
| `CE - Meta ViewCategory` | Custom Event | `view_item_list` where `{{DLV - meta_event}}` equals `ViewCategory` |

---

## 4. Required Tags

### A. Google Analytics 4 (GA4)
1. **GA4 - Google Tag**
   - Tag Type: **Google Tag**
   - Tag ID: `G-YOUR_MEASUREMENT_ID` (use a GTM Constant variable `{{GA4 Measurement ID}}`)
   - Configuration Settings: `send_page_view = false` (handled via `CE - page_view` for SPA route parity)
   - Trigger: `Consent Init` (or `All Pages` with built-in `analytics_storage` consent check)
2. **GA4 - Page View**
   - Tag Type: **Google Analytics: GA4 Event**
   - Measurement ID: `{{GA4 Measurement ID}}`
   - Event Name: `page_view`
   - Event Parameters: `page_location = {{DLV - page_location}}`, `page_title = {{DLV - page_title}}`
   - Trigger: `CE - page_view`
3. **GA4 - Ecommerce Events**
   - Tag Type: **Google Analytics: GA4 Event**
   - Measurement ID: `{{GA4 Measurement ID}}`
   - Event Name: `{{Event}}`
   - More Settings -> Ecommerce: **Send Ecommerce data** = checked, **Data source** = `Data Layer`
   - Trigger: `CE - GA4 Ecommerce`

### B. Meta Pixel (Configured Strictly Inside GTM)
1. **Meta Pixel - Base Code**
   - Tag Type: Custom HTML (or official Meta Pixel GTM community template)
   - Consent Settings: Require `ad_storage`
   - Initialize with `fbq('init', '{{Meta Pixel ID}}');` (no hardcoded IDs in application code)
   - Trigger: `CE - page_view` (fire `fbq('track', 'PageView')` once per page view)
2. **Meta Pixel - Standard Events**
   - Trigger: `CE - Meta Standard Events`
   - Calls `fbq('track', '{{DLV - meta_event}}', { content_ids, content_name, content_type, content_category, value, currency, contents })`
3. **Meta Pixel - ViewCategory (Custom Event)**
   - Trigger: `CE - Meta ViewCategory`
   - Calls `fbq('trackCustom', 'ViewCategory', { content_category, content_ids, content_type, currency })`

---

## 5. Event Mapping Reference

| App Action | `dataLayer` Event | GA4 Event | Meta Pixel Event |
|---|---|---|---|
| Route load / navigation | `page_view` | `page_view` | `PageView` |
| Category / catalogue view | `view_item_list` | `view_item_list` | `ViewCategory` (custom) |
| Product card click | `select_item` | `select_item` | — |
| Product detail view | `view_item` | `view_item` | `ViewContent` |
| Add to cart click | `add_to_cart` | `add_to_cart` | `AddToCart` |
| Remove from cart click | `remove_from_cart` | `remove_from_cart` | — |
| Cart opened / viewed | `view_cart` | `view_cart` | — |
| Checkout started | `begin_checkout` | `begin_checkout` | `InitiateCheckout` |
| Delivery form validated | `add_shipping_info` | `add_shipping_info` | — |
| WhatsApp checkout opened | `generate_lead` | `generate_lead` | `Lead` |

> **Privacy & Integrity Rules:**
> - Customer names, phone numbers, and delivery addresses are **never** pushed to `dataLayer`.
> - Opening WhatsApp fires `generate_lead` / `Lead`, **never** a fabricated `purchase` event.
