import type { CatalogItem } from "@/data/catalog";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, absoluteUrl } from "@/lib/seo";

/**
 * schema.org JSON-LD for Google (product cards, brand panel) and AI search.
 *
 * Added 2026-12-06 after an audit found the 12 product pages carried no
 * Product data and the site no Organization data, so Google could show no
 * price or product card. Every value here is DERIVED from catalog.ts and
 * seo.ts -- never type a price or a claim in this file, or it drifts from
 * what the page says and Google penalises the mismatch.
 *
 * Deliberately left out: hasMerchantReturnPolicy (our policy is remake or
 * refund on fit, not a standard return window, and a wrong machine-readable
 * claim is worse than none) and delivery times.
 */

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/brand/shaklek-logo-email.png"),
    description: SITE_DESCRIPTION,
    email: "hello@shaklek.com",
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    sameAs: ["https://www.instagram.com/shaklek.uae/"],
  };
}

export function productJsonLd(item: CatalogItem) {
  const url = absoluteUrl(`/design/${item.slug}`);
  const images = [item.image, item.backImage]
    .filter((s): s is string => Boolean(s))
    .map(absoluteUrl);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: `${item.name}. ${item.descriptor}. Made to order in your measurements in 100% linen.`,
    url,
    sku: item.slug,
    image: images,
    material: "Linen",
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "AED",
      // The "from" price the page shows; options can only add to it.
      price: item.price,
      // NOT schema.org/MadeToOrder: Google's Rich Results Test rejects it as
      // an invalid enum value (tested 2026-12-06). InStock = orderable now.
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: SITE_NAME },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        // Delivery is included in every price (app/shipping/page.tsx); the
        // Checkout Session sets no shipping_cost.
        shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "AED" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "AE" },
      },
    },
  };
}

/** Escape "<" so a value can never close the <script> tag early. */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
