/**
 * Google search title and meta description per product (/design/[slug]).
 *
 * Added 2026-12-06 from planning/marketing/keyword-research-2026-12.md: every
 * competitor ranking for "linen abaya dubai" etc. puts product + linen +
 * Dubai/UAE in the title; ours said only the product name. Copy written by GPT
 * (planning/marketing/seo-product-copy-2026-12/seo-gpt7.md), fact-checked three
 * times by shaklek-marketing against catalog.ts / parameterSliders.ts /
 * included.ts; founder approved putting titles + metas live 2026-12-06.
 *
 * ⚠️ These are claims about the product. If a colour, option or inclusion
 * changes in catalog.ts, re-read the line here. A slug missing from this map
 * falls back to the generic title/description in design/[slug]/page.tsx.
 * The site appends " · Shaklek" to the title (layout.tsx template).
 */
export const PRODUCT_SEO: Record<string, { title: string; description: string }> = {
  "oversized-shirt": {
    title: "Oversized Linen Shirt for Women in Dubai",
    description:
      "A relaxed linen shirt for warm days, with your choice of sleeve and length. We cut it to your measurements in the UAE for a fit that moves with you.",
  },
  "wide-leg-trousers": {
    title: "Linen Trousers for Women in Dubai",
    description:
      "Move through warm days in high-waist linen trousers. Choose straight or wide legs and cropped or full length, made to your measurements.",
  },
  "structured-blouse": {
    title: "Linen Peplum Blouse for Women in Dubai",
    description:
      "A soft linen peplum blouse with a minimal dart for a clean shape. Choose sleeve and length options; we make it to your measurements in the UAE.",
  },
  "banded-trousers": {
    title: "Cuffed Linen Trousers for Women in Dubai",
    description:
      "Give warm-day dressing a polished finish with linen trousers and a tailored cuffed hem. Choose leg width and length, made to your measurements in the UAE.",
  },
  "wrap-top": {
    title: "Asymmetric Linen Wrap Shirt for Women in Dubai",
    description:
      "A 100% linen wrap shirt for women in Dubai, with asymmetric fronts, soft gathered folds at the left waist and an asymmetric hem. Made to measure in the UAE.",
  },
  "high-neck-top": {
    title: "High Neck Linen Top for Women in Dubai",
    description:
      "A white 100% linen high neck top with a tie waist and your choice of long or short sleeves. Made to your measurements in the UAE, with free UAE delivery.",
  },
  "pleated-trousers": {
    title: "Pleated Linen Trousers for Women in Dubai",
    description:
      "Move through warm workdays in linen trousers with a relaxed leg and pleats. Choose straight or wide legs and your length, made to your measurements.",
  },
  "cargo-trousers": {
    title: "Linen Cargo Trousers for Women in Dubai",
    description:
      "Bring ease to warm-day dressing with linen cargo trousers and side pockets. Choose leg width and length; we make them to your measurements in the UAE.",
  },
  "utility-shirt": {
    title: "Tie-Waist Linen Shirt for Women in Dubai",
    description:
      "Bring a polished finish to warm workdays with a linen shirt, chest pockets and a tie waist. Choose sleeve and length options, made to your measurements.",
  },
  "open-abaya": {
    title: "Open Linen Abaya for Women in Dubai",
    description:
      "An open linen abaya with a folded edge and matching shayla for summer wear. Choose midi or maxi length and sleeve width, made to your measurements.",
  },
  "buttoned-abaya": {
    title: "Buttoned Linen Abaya for Women in Dubai",
    description:
      "A linen abaya with frog closures and a matching shayla, made to your measurements in the UAE. Choose midi or maxi length and four or five closures.",
  },
  "slip-dress": {
    title: "Linen Slip Dress for Women in Dubai",
    description:
      "Let natural linen fall softly in a sleeveless slip dress. Choose a round or V neckline and midi or maxi length, made to your measurements in the UAE.",
  },
  "buttoned-dress": {
    title: "Buttoned Linen Dress for Women in Dubai",
    description:
      "A sleeveless linen dress with buttons to the hem and pockets for daily wear. Choose a round or V neckline and midi or maxi length, made to measure.",
  },
  "zip-skirt": {
    title: "Linen Front Zip Skirt for Women in Dubai",
    description:
      "A 100% linen skirt for women in Dubai, with a front zip and open front slit. Choose the slit height; we cut it to your measurements in the UAE.",
  },
};
