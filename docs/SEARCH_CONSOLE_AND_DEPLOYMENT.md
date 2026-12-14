# AMBRÉ Deployment, Search Console & Static Catalogue Guide

## 1. Environment Variables

Copy `.env.example` to `.env.local` (or configure in your hosting dashboard):

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (no trailing slash) | `https://ambre.in` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp Business phone number (digits + country code) | `918448210619` |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID | `GTM-XXXXXXX` |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Optional GA4 ID reference | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional Meta Pixel ID reference | `000000000000000` |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console verification token | `your-gsc-token` |

---

## 2. Managing Products Without an Admin Panel

All products are stored in `src/data/products.json` and images live in `public/products/`.

To add, update, or remove a product:
1. Place product photos inside `public/products/` (recommended 1:1 square JPG/WebP, 1080×1080 or 1600×1600).
2. Add or edit the product object in `src/data/products.json` with a unique `id`, URL-safe `slug`, INR `price` and `mrp`, `category` (`perfumes` | `shirts` | `wallets` | `women-bags`), `bagStyle` (if Women's Bags), `availability` (`in_stock` | `out_of_stock`), `seoTitle`, `seoDescription`, and `altText`.
3. Rebuild and deploy. `/sitemap.xml`, `/products/[slug]`, and category listings update automatically.

---

## 3. Deploying to Production (Vercel Recommended)

Next.js App Router features (`next/image`, dynamic `/sitemap.xml`, `/robots.txt`, permanent `redirects()` in `next.config.ts`) run natively on Vercel with zero extra adapters:

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project in **Vercel** (`vercel.com/new`).
3. Add all environment variables from Section 1 (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`).
4. Deploy (`npm run build`).
5. Attach your custom domain (e.g., `ambre.in` and `www.ambre.in` redirecting to canonical `ambre.in`) — Vercel provisions automatic HTTPS/TLS certificates.

*(If deploying to **Cloudflare Pages** / Workers instead, use `@opennextjs/cloudflare` via `frameworks-on-cloudflare` so Next.js Image optimization, redirects, and SSR routes remain supported.)*

---

## 4. Google Search Console Readiness & Verification Steps

The storefront exposes:
- `/sitemap.xml` (dynamically includes all category, style, brand, and 66 product URLs)
- `/robots.txt` (allows all public pages; disallows `/cart` and `/checkout`)
- Canonical tags, Open Graph/Twitter metadata, `Organization`, `WebSite`, `Product`, `Offer`, and `BreadcrumbList` JSON-LD

Once deployed to your live domain:
1. **Verify the Domain**:
   - Open [Google Search Console](https://search.google.com/search-console) and add your property (`https://ambre.in` or Domain property).
   - Either add the DNS TXT record at your registrar, or paste the verification `content` token into `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy (`<meta name="google-site-verification" ... />` is rendered automatically in `src/app/layout.tsx`).
2. **Submit the Sitemap**:
   - In Search Console -> **Sitemaps**, submit `https://ambre.in/sitemap.xml` and confirm status shows **Success**.
3. **Inspect Individual URLs**:
   - Use **URL Inspection** on `/`, `/collections/perfumes`, `/collections/women-bags`, and sample `/products/[slug]` pages, then click **Test Live URL** and **Request Indexing**.
4. **Monitor Indexing & Rich Results**:
   - Check **Indexing -> Pages** for any 4xx/5xx or canonical warnings.
   - Check **Enhancements / Shopping -> Product snippets** to confirm `Product` and `Offer` JSON-LD are valid.
5. **Monitor Core Web Vitals**:
   - Review **Experience -> Core Web Vitals** (LCP, INP, CLS) after field traffic accumulates and run **Meta Pixel Helper** + **GTM Preview** against the live HTTPS site to verify tag firing after consent.
