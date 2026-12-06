import { marketingAllowed } from "@/lib/consent";

/**
 * Google Ads purchase conversion. Added 2026-12-06 (founder approved the
 * shaklek-ads plan: playbook section 9, Decision log 2026-12-06).
 *
 * SWITCHED OFF until both variables are set: with either missing, no Google
 * script loads and nothing is sent. Both are NEXT_PUBLIC_, inlined at BUILD
 * time, so setting them in Amplify needs a redeploy (no build-spec allowlist
 * entry needed for NEXT_PUBLIC_ -- same as NEXT_PUBLIC_META_PIXEL_ID).
 *
 *   NEXT_PUBLIC_GOOGLE_ADS_ID              "AW-123456789"
 *   NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL  the conversion label, e.g. "AbC-D_efGhIjK"
 *
 * Same rules as the Meta pixel (lib/metaPixel.ts):
 *   1. a tracker never breaks the page -- every call is wrapped
 *   2. nothing loads or fires without marketing consent
 *   3. no personal data: order id, value and currency only
 */

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const PURCHASE_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL;

export const googleAdsEnabled = Boolean(ADS_ID && PURCHASE_LABEL);
export const GOOGLE_ADS_ID = ADS_ID;

type Gtag = (...args: unknown[]) => void;

/** The standard gtag stub: queues calls in dataLayer until gtag.js loads. */
function gtag(): Gtag {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== "function") {
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }
  return w.gtag;
}

export function trackGooglePurchase(orderId: string, totalAed: number) {
  try {
    if (!googleAdsEnabled || !marketingAllowed()) return;
    gtag()("event", "conversion", {
      send_to: `${ADS_ID}/${PURCHASE_LABEL}`,
      value: Math.round(totalAed * 100) / 100,
      currency: "AED",
      // Google drops a second conversion with the same transaction_id, so a
      // refresh of the confirmation page cannot double-count.
      transaction_id: orderId,
    });
  } catch {
    // Never let analytics break the page that confirms someone's order.
  }
}
