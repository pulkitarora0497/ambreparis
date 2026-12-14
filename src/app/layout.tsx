import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import React from "react";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CartDrawer } from "@/components/CartDrawer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { CartProvider } from "@/context/CartContext";
import { ConsentProvider } from "@/context/ConsentContext";
import { SITE_CONFIG } from "@/lib/format";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "AMBRÉ: The Art of Everyday Luxury",
    template: "%s",
  },
  description:
    "Designed in Paris. Fine French perfume oils, 60 LEA pure linen shirts, slim full-grain leather wallets, and artisan woven totes crafted for daily rituals.",
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
  openGraph: {
    title: "AMBRÉ: The Art of Everyday Luxury",
    description:
      "Fine French perfume oils, 60 LEA pure linen, full-grain leather, and artisan woven totes crafted for daily rituals.",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandFullName,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hero-flagship.jpg", alt: "AMBRÉ PARIS Flagship Collection" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMBRÉ: The Art of Everyday Luxury",
    description:
      "Fine French perfume oils, 60 LEA pure linen, full-grain leather, and artisan woven totes crafted for daily rituals.",
    images: ["/images/hero-flagship.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-champagne-light selection:text-light-on-surface"
      >
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ConsentProvider>
          <CartProvider>
            <AnalyticsScripts />
            <Header />
            <div className="flex-1 flex flex-col">{children}</div>
            <Footer />
            <CartDrawer />
            <ConsentBanner />
          </CartProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
