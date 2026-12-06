"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { GOOGLE_ADS_ID, googleAdsEnabled } from "@/lib/googleAds";
import { CONSENT_EVENT, marketingAllowed } from "@/lib/consent";

/**
 * Loads gtag.js for Google Ads, only when switched on (lib/googleAds.ts) AND
 * the visitor accepted marketing cookies -- the same gate as MetaPixel.tsx.
 * The Google hosts it needs are allowed in next.config.ts (CSP).
 *
 * allow_enhanced_conversions:false is PINNED IN CODE: /order-confirmed shows
 * the customer's email, and ticking "enhanced conversions" in the Google Ads
 * console (no git trace) would let the tag scrape and send it (security
 * review 2026-12-06). Turning it on must be a code change, not a checkbox.
 */
export default function GoogleAdsTag() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const sync = () => setConsented(marketingAllowed());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (!googleAdsEnabled || !consented) return null;

  return (
    <>
      <Script
        id="google-ads-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GOOGLE_ADS_ID}',{allow_enhanced_conversions:false});`}
      </Script>
    </>
  );
}
