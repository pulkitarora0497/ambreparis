"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import { useConsent } from "@/context/ConsentContext";
import { GTM_ID, hasConfiguredGTM, trackPageView } from "@/lib/analytics";

export function AnalyticsScripts() {
  const pathname = usePathname();
  const { preferences } = useConsent();

  const shouldLoadTracking =
    hasConfiguredGTM() &&
    Boolean(preferences?.analytics || preferences?.marketing);

  useEffect(() => {
    if (!preferences?.analytics && !preferences?.marketing) return;
    const url = window.location.href;
    const title = document.title;
    trackPageView(url, title);
  }, [pathname, preferences]);

  if (!shouldLoadTracking) return null;

  return (
    <Script
      id="gtm-loader"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  );
}
