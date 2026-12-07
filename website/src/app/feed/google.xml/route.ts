import { PRODUCT_INTRO } from "@/data/productDescriptions";
import { includedWith, catalog, type CatalogItem } from "@/data/catalog";
import { colors } from "@/data/colors";
import { SITE_URL } from "@/lib/seo";

/**
 * Product feed for Google Merchant Center (free Shopping listings, later
 * Shopping / Performance Max ads). Added 2026-12-06.
 *
 * Same shape as /feed/meta.xml -- one entry per (item, colourway), every field
 * derived from catalog.ts -- plus what Google requires for apparel and Meta
 * does not: identifier_exists=no (we have no GTIN/MPN), gender, age_group, a
 * precise google_product_category, and UAE shipping at AED 0.
 * Handling time lives in Merchant Center's delivery settings, not here.
 *
 * No g:size: every piece is made to the customer's measurements or any size
 * XS-XXL at one price, so there is no per-size variant to list.
 */

export const dynamic = "force-static";
export const revalidate = 3600;

// IDs checked against Google's taxonomy-with-ids.en-US.txt, 2026-12-06.
const GOOGLE_CATEGORY: Record<CatalogItem["category"], number> = {
  Shirt: 212, // Clothing > Shirts & Tops
  Skirt: 1581, // Clothing > Skirts
  Pants: 204, // Clothing > Pants
  Dress: 2271, // Clothing > Dresses
  Abaya: 5388, // Clothing > Traditional & Ceremonial Clothing
};

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const entries: string[] = [];

  for (const item of catalog) {
    for (const c of colors) {
      const photo = item.colorImages?.[c.name]?.front;
      if (!photo) continue;
      const back = item.colorImages?.[c.name]?.back;
      const link = `${SITE_URL}/design/${item.slug}?color=${encodeURIComponent(c.name)}`;

      // The product page's own intro first (data/productDescriptions.ts,
      // fact-checked against photos), then the made-to-order line. 2026-12-07.
      const description =
        (PRODUCT_INTRO[item.slug] ? `${PRODUCT_INTRO[item.slug]} ` : `${item.descriptor}. `) +
        `Made to order in 100% natural linen, cut to your ` +
        `measurements or a standard size for the same price. Choose the cut, the ` +
        `length and the colour, and our team makes it for you, piece by piece, ` +
        `in 10 working days. Delivered anywhere in the UAE.`;

      entries.push(
        [
          "    <item>",
          `      <g:id>${esc(`${item.slug}-${c.name.toLowerCase()}`)}</g:id>`,
          `      <g:item_group_id>${esc(item.slug)}</g:item_group_id>`,
          `      <g:title>${esc(`${item.name}${includedWith(item.category).map((p) => ` + ${p.name}`).join("")} in ${c.name} linen`)}</g:title>`,
          `      <g:description>${esc(description)}</g:description>`,
          `      <g:link>${esc(link)}</g:link>`,
          `      <g:image_link>${esc(SITE_URL + photo)}</g:image_link>`,
          back ? `      <g:additional_image_link>${esc(SITE_URL + back)}</g:additional_image_link>` : "",
          `      <g:brand>Shaklek</g:brand>`,
          `      <g:identifier_exists>no</g:identifier_exists>`,
          `      <g:condition>new</g:condition>`,
          `      <g:availability>in stock</g:availability>`,
          `      <g:price>${item.price}.00 AED</g:price>`,
          `      <g:color>${esc(c.name)}</g:color>`,
          `      <g:material>Linen</g:material>`,
          `      <g:gender>female</g:gender>`,
          `      <g:age_group>adult</g:age_group>`,
          `      <g:google_product_category>${GOOGLE_CATEGORY[item.category]}</g:google_product_category>`,
          `      <g:product_type>${esc(`Womenswear > ${item.category}`)}</g:product_type>`,
          // Delivery is included in every price (app/shipping/page.tsx).
          `      <g:shipping><g:country>AE</g:country><g:price>0.00 AED</g:price></g:shipping>`,
          // No max_handling_time here ON PURPOSE: the founder set handling
          // 10-14 days, Mon-Sat, cut-off 2 PM in Merchant Center itself
          // (2026-12-06). An item-level value would override her setting.
          "    </item>",
        ]
          .filter(Boolean)
          .join("\n"),
      );
    }
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n` +
    `  <channel>\n` +
    `    <title>Shaklek</title>\n` +
    `    <link>${SITE_URL}</link>\n` +
    `    <description>Made to order in 100% linen in the UAE.</description>\n` +
    entries.join("\n") +
    `\n  </channel>\n</rss>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
