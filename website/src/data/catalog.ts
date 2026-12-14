export type DressTier = "standard" | "elaborate";

export type CatalogItem = {
  slug: string;
  name: string;
  category: "Shirt" | "Skirt" | "Pants" | "Dress" | "Abaya";
  // ⚠️ OVERRIDES WHICH SLIDERS THIS ITEM OFFERS, without changing its category.
  // Two products can share a category and still customise differently: the Open
  // Abaya is length x sleeve width, the Jacket Abaya is length x closure. Left
  // unset, the item uses its category's sliders, which is what all eight
  // original products do. See paramsForCategory() in parameterSliders.ts for
  // why this is a separate key rather than a new category.
  paramSet?: string;
  price: number;
  descriptor: string;
  badge?: "TRENDING" | "NEW";
  gradient: [string, string];
  dressTier?: DressTier;
  // Real photography, once generated -- falls back to the gradient when
  // absent so items can be migrated one at a time. image/backImage are the
  // default (Ivory) pair shown on the catalog grid; colorImages holds
  // additional color variants shown once a customer picks a color on the
  // design page -- keyed by the color names in src/data/colors.ts.
  image?: string;
  backImage?: string;
  colorImages?: Partial<Record<string, { front: string; back: string }>>;
  // Real per-combo renders for the "render" tier sliders (see
  // parameterSliders.ts) -- keyed by color, then by comboKeyForCategory().
  // Falls back to colorImages when a combo hasn't been generated yet, so
  // items can be migrated one at a time same as colorImages itself.
  comboImages?: Partial<Record<string, Partial<Record<string, { front: string; back: string }>>>>;
  // Overrides parameterSliders.ts's defaultIndex per slider type, for items
  // whose base photo doesn't match the category-wide default -- e.g.
  // Peplum Blouse's photo is a half sleeve, not SHIRT_PARAMS' "long"
  // default, so its initial slider position/preview would otherwise be
  // wrong on first load.
  defaultChanges?: Partial<Record<string, string>>;
};

// Pricing set 2026-08-22, revised 2026-08-26 -- see planning/pricing-todo.md
// for the model, the CAC assumptions and the capacity constraint behind it.
//
// DO NOT restate the ladder in this comment. It said "Shirt 390 · Skirt 420 ·
// Pants 450 · Dress 620" for four days while the object below said 389/419/
// 429/619, and the margin case was argued from the comment. The numbers are
// three lines down; read them there.
//
// These are LIST prices, and they are LINEN prices -- linen is the only
// sellable fabric (src/data/fabrics.ts). Any discount is applied as a Stripe
// promotion code at checkout, never by discounting these. As of 2026-08-26
// there is NO active promotion code: the founder withdrew the 20% welcome
// offer, and WELCOME20 is deactivated in live Stripe with 0 redemptions.
// Supersedes the dossier's Section 9 ladder (290/320/350/490 + elaborate 670);
// the elaborate dress tier is dropped -- simple designs only.
// ⚠️ DISPLAY ONLY, AS OF 2026-09-12. Nothing charges off this any more.
// `/upload` was removed and `src/lib/pricing.ts` now prices EVERY line from a
// real catalogue slug, so this ladder is read by `/faq` and nowhere else.
// Keep it true anyway -- it is a published price list.
// It sat at 389/419/429/619 from 2026-08-26 to 2026-09-12 while the catalogue
// below moved to 449/519 on 2026-09-08 -- so an uploaded shirt was sold at 389
// and uploaded trousers at 429, 60 and 90 AED under the same garment bought
// from the catalogue, and the FAQ published the old ladder as fact.
// KEEP THESE IN STEP WITH THE ITEMS BELOW. A price lives in exactly two places
// in this file and they must agree.
// ⬆ REPRICED 2026-11-05, founder chose option A (+~20%) after marketing and
// fashion people told her the prices were low for made-to-order with home
// tailoring: shirt 449->549, pants 519->619, dress 699->849, abaya 949->999 (A said 1149; founder chose 999).
export const BASE_PRICE_BY_CATEGORY: Record<CatalogItem["category"], number> = {
  Shirt: 549,
  Skirt: 549, // no skirt ships yet; less cloth than a shirt, more stitching, so it lands on the same number
  Pants: 619,
  Dress: 849, // ⬆ 849 since 2026-11-05 (founder, option A, +~20%: "prices are low for made-to-order"). Was: ✅ TWO DRESSES SHIP, AND THIS IS 699. Founder, 2026-09-27, up from 649.
              // The comment here used to read "NO DRESS AT LAUNCH ... nothing is
              // photographed, priced or listed" -- stale since 2026-09-20, when slip-dress
              // and buttoned-dress both landed in this file with twelve frames each.
              // ⚠️ 799 WAS PROPOSED AND PUT BACK DOWN, deliberately. At 2.75m and 90
              // to make, 799 earns 64.4% -- the only price in the range above the band --
              // and it asked the most money for the simplest garment: sleeveless, 2.75m,
              // chosen for being easy to make, sitting 150 AED under a 5.2m abaya with a
              // shayla. 699 is 59.8%, alongside pants at 60.5%, and it keeps the ladder
              // 449 / 519 / 699 / 949. Her call, 2026-09-27.
  Abaya: 999, // 999 since 2026-11-05: option A said 1149, founder moved it to 999 to stay under 1,000 (custom abayas are cheap at local tailors). Was: ✅ 949, AND IT INCLUDES A SHAYLA. Founder, 2026-09-27, walking the
              // number up herself: 749, then 799-with-scarf, then 999, then "949 with
              // scarf is good". The shayla is not a gift -- ~0.7m of cloth plus a hem,
              // about 50 AED landed -- which is exactly why 799-with-scarf was rejected
              // at 50.9%.
              // ⚠️ THE METRES WENT UP, WHICH IS WHY THE PRICE DID. Founder,
              // 2026-09-27: the lay is 4-4.5m, not the 3-3.5 this file modelled. Modelled
              // at 4.5, the worse end, the way tailoring is modelled at 90. Cloth alone is
              // then 162 AED and the old 699 would have earned 50.3%. At 949 with the
              // shayla -- 5.2m and 105 to make -- it is 58.1%, the shirt's own margin.
              // ⚠️ AND THE 124m ALREADY BOUGHT IS NOW 23 ABAYAS, not 35.
              // ⏳ THE SHAYLA HEM IS NOT QUOTED. 15 AED is a guess; the tailor's 80-90
              // covered "abaya and dress" only. It cannot break this price -- even a
              // generous 1m shayla holds 58.4% -- but it is a guess, not a quote.
              // ⏳ THE GILET IS THE OTHER UNQUOTED NUMBER.
              // ⚠️ This price is PUBLISHED in the journal article
              // "how-much-does-an-abaya-cost-in-dubai". Change one, change both.
};

// ⚠️ NAMES ARE PLAIN AND DESCRIPTIVE ON PURPOSE, AND THAT WAS CHECKED RATHER
// THAN ASSUMED. Renamed 2026-09-20 after the founder asked whether the naming
// could be "more fancy".
//
// Invented per-garment names were proposed (Layla Abaya, Noor Shirt) and she
// rejected them on sight: "it feels random". She was right -- they were, and
// the brands this range is compared to do the opposite. Toteme sells "Linen
// Dress" and "Linen Tent Dress", The Row "cashmere wool tank dress", COS the
// same. Invented names belong to a different tier and are earned over decades
// (the Birkin, the 2.55); applied at launch they read as trying.
//
// Putting the MATERIAL in every name was proposed next, which is what those
// brands actually do, and she killed that too: "ours is all linen so doesn't
// make sense to add linen to every one". Also right -- Toteme names the
// material because it sells wool and silk as well. Everything here is linen,
// so the word carries no information.
//
// WHAT CHANGED, and every one is the garment's OWN descriptor rather than a
// style reference:
//   Pants -> Trousers on all four. UAE follows British English, and "pants"
//     reads as underwear to a large share of the market.
//   Banded -> Cuffed Trousers        (its descriptor already said "cuffed hem")
//   Utility -> Tie-Waist Shirt       ("chest pockets, tie waist")
//   Structured -> Peplum Blouse      it IS a peplum -- checked against the
//     photograph, not the old name. "Structured" also fought the product: the
//     cloth is soft 145gsm linen and nothing about it is structured.
//
// ⚠️ SLUGS DID NOT CHANGE, deliberately. /design/banded-trousers still resolves
// and keeps its search history; renaming a URL throws that away for nothing.
// So slug and name now disagree on three items, and that is intended.
const ALL_ITEMS: CatalogItem[] = [
  {
    slug: "oversized-shirt",
    name: "Oversized Shirt",
    category: "Shirt",
    price: 549,
    descriptor: "Relaxed fit",
    gradient: ["#f5f0e8", "#e8e4dc"],
    image: "/catalog/oversized-shirt/oversized-shirt-front.jpg",
    backImage: "/catalog/oversized-shirt/oversized-shirt-back-v2.jpg",
    colorImages: {
      Ivory: { front: "/catalog/oversized-shirt/oversized-shirt-front.jpg", back: "/catalog/oversized-shirt/oversized-shirt-back-v2.jpg" },
      White: { front: "/catalog/oversized-shirt/oversized-shirt-white-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-white-back-v2-nf.jpg" },
      Navy: { front: "/catalog/oversized-shirt/oversized-shirt-navy-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-navy-back-v2-nf.jpg" },
      Burgundy: { front: "/catalog/oversized-shirt/oversized-shirt-burgundy-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-burgundy-back-v2-nf.jpg" },
    },
    // Pilot for real per-combo rendering (Sleeves x Length) -- see
    // [[project_shaklek_customization_params]] and parameterSliders.ts.
    // "long:normal" isn't generated -- it's identical to colorImages above.
    comboImages: {
      Ivory: {
        "short:normal": { front: "/catalog/oversized-shirt/oversized-shirt-ivory-combo-short-normal-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-ivory-combo-short-normal-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/oversized-shirt/oversized-shirt-ivory-combo-long-longer-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-ivory-combo-long-longer-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/oversized-shirt/oversized-shirt-ivory-combo-short-longer-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-ivory-combo-short-longer-back-v2-nf.jpg" },
      },
      White: {
        "short:normal": { front: "/catalog/oversized-shirt/oversized-shirt-white-combo-short-normal-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-white-combo-short-normal-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/oversized-shirt/oversized-shirt-white-combo-long-longer-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-white-combo-long-longer-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/oversized-shirt/oversized-shirt-white-combo-short-longer-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-white-combo-short-longer-back-v2-nf.jpg" },
      },
      Navy: {
        "short:normal": { front: "/catalog/oversized-shirt/oversized-shirt-navy-combo-short-normal-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-navy-combo-short-normal-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/oversized-shirt/oversized-shirt-navy-combo-long-longer-front-v2-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-navy-combo-long-longer-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/oversized-shirt/oversized-shirt-navy-combo-short-longer-front-v3-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-navy-combo-short-longer-back-v3-nf.jpg" },
      },
      Burgundy: {
        "short:normal": { front: "/catalog/oversized-shirt/oversized-shirt-burgundy-combo-short-normal-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-burgundy-combo-short-normal-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/oversized-shirt/oversized-shirt-burgundy-combo-long-longer-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-burgundy-combo-long-longer-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/oversized-shirt/oversized-shirt-burgundy-combo-short-longer-front-nf.jpg", back: "/catalog/oversized-shirt/oversized-shirt-burgundy-combo-short-longer-back-v2-nf.jpg" },
      },
    },
  },
  {
    slug: "wide-leg-trousers",
    name: "Relaxed Trousers",
    category: "Pants",
    price: 619,
    descriptor: "High waist",
    gradient: ["#ede8e4", "#e0dcd8"],
    image: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-wide-cropped-front-v2.jpg",
    backImage: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-wide-cropped-back-v2.jpg",
    colorImages: {
      Ivory: { front: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-back-v2.jpg" },
      White: { front: "/catalog/wide-leg-trousers/wide-leg-trousers-white-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-white-back-v2.jpg" },
      Navy: { front: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-front-v3.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-back-v2.jpg" },
      Burgundy: { front: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-front-nf.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-back-v2-nf.jpg" },
    },
    // "wide:full" isn't generated -- it's identical to colorImages above.
    // Navy and Ivory are the generated masters; Burgundy/White are derived
    // from them by recolour and not wired up yet.
    comboImages: {
      Ivory: {
        "straight:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-straight-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-wide-full-front-v3.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-wide-full-back-v3.jpg" },
        "wide:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-wide-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-ivory-combo-wide-cropped-back-v2.jpg" },
      },
      Burgundy: {
        "straight:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-combo-straight-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-combo-wide-full-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-combo-wide-full-back-v2.jpg" },
        "wide:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-combo-wide-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-burgundy-combo-wide-cropped-back-v2.jpg" },
      },
      White: {
        "straight:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-straight-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-wide-full-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-wide-full-back-v2.jpg" },
        "wide:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-wide-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-wide-cropped-back-v2.jpg" },
      },
      Navy: {
        "straight:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-combo-straight-cropped-front-v2.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-combo-wide-full-front-v3.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-combo-wide-full-back-v3.jpg" },
        "wide:cropped": { front: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-combo-wide-cropped-front-v3.jpg", back: "/catalog/wide-leg-trousers/wide-leg-trousers-navy-combo-wide-cropped-back-v3.jpg" },
      },
    },
    defaultChanges: { leg_width: "wide", garment_length: "cropped" },
  },
  {
    slug: "structured-blouse",
    name: "Peplum Blouse",
    category: "Shirt",
    price: 549,
    descriptor: "Minimal dart",
    gradient: ["#efeae4", "#e2ded8"],
    image: "/catalog/structured-blouse/structured-blouse-ivory-combo-long-normal-front.jpg",
    backImage: "/catalog/structured-blouse/structured-blouse-ivory-combo-long-normal-back.jpg",
    colorImages: {
      Ivory: { front: "/catalog/structured-blouse/structured-blouse-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-back-nf.jpg" },
      White: { front: "/catalog/structured-blouse/structured-blouse-white-front-v2-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-white-back-nf.jpg" },
      Navy: { front: "/catalog/structured-blouse/structured-blouse-navy-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-navy-back-nf.jpg" },
      Burgundy: { front: "/catalog/structured-blouse/structured-blouse-burgundy-front-v2-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-burgundy-back-nf.jpg" },
    },
    // "short:normal" isn't generated -- it's identical to colorImages above
    // (the existing photo's half sleeve is the "short" option for this item).
    comboImages: {
      Ivory: {
        "long:normal": { front: "/catalog/structured-blouse/structured-blouse-ivory-combo-long-normal-front.jpg", back: "/catalog/structured-blouse/structured-blouse-ivory-combo-long-normal-back.jpg" },
        "long:longer": { front: "/catalog/structured-blouse/structured-blouse-ivory-combo-long-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-ivory-combo-long-longer-back-nf.jpg" },
        "short:longer": { front: "/catalog/structured-blouse/structured-blouse-ivory-combo-short-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-ivory-combo-short-longer-back-nf.jpg" },
      },
      White: {
        "long:normal": { front: "/catalog/structured-blouse/structured-blouse-white-combo-long-normal-front-v2-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-white-combo-long-normal-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/structured-blouse/structured-blouse-white-combo-long-longer-front-v2-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-white-combo-long-longer-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/structured-blouse/structured-blouse-white-combo-short-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-white-combo-short-longer-back-nf.jpg" },
      },
      Navy: {
        "long:normal": { front: "/catalog/structured-blouse/structured-blouse-navy-combo-long-normal-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-navy-combo-long-normal-back-nf.jpg" },
        "long:longer": { front: "/catalog/structured-blouse/structured-blouse-navy-combo-long-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-navy-combo-long-longer-back-nf.jpg" },
        "short:longer": { front: "/catalog/structured-blouse/structured-blouse-navy-combo-short-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-navy-combo-short-longer-back-nf.jpg" },
      },
      Burgundy: {
        "long:normal": { front: "/catalog/structured-blouse/structured-blouse-burgundy-combo-long-normal-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-burgundy-combo-long-normal-back-nf.jpg" },
        "long:longer": { front: "/catalog/structured-blouse/structured-blouse-burgundy-combo-long-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-burgundy-combo-long-longer-back-nf.jpg" },
        "short:longer": { front: "/catalog/structured-blouse/structured-blouse-burgundy-combo-short-longer-front-nf.jpg", back: "/catalog/structured-blouse/structured-blouse-burgundy-combo-short-longer-back-nf.jpg" },
      },
    },
    // The base photo is a half sleeve, not SHIRT_PARAMS' "long" default.
  },
  {
    slug: "banded-trousers",
    name: "Cuffed Trousers",
    category: "Pants",
    price: 619,
    descriptor: "Tailored, cuffed hem",
    gradient: ["#f0ece4", "#e2ddd4"],
    image: "/catalog/banded-trousers/banded-trousers-ivory-combo-wide-cropped-front.jpg",
    backImage: "/catalog/banded-trousers/banded-trousers-ivory-combo-wide-cropped-back.jpg",
    colorImages: {
      Ivory: { front: "/catalog/banded-trousers/banded-trousers-ivory-front-v2-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-ivory-back-v2-nf.jpg" },
      White: { front: "/catalog/banded-trousers/banded-trousers-white-front-v2-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-white-back-v2-nf.jpg" },
      Navy: { front: "/catalog/banded-trousers/banded-trousers-navy-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-navy-back-v2-nf.jpg" },
      Burgundy: { front: "/catalog/banded-trousers/banded-trousers-burgundy-front-v2-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-burgundy-back-v2-nf.jpg" },
    },
    comboImages: {
      Ivory: {
        "straight:cropped": { front: "/catalog/banded-trousers/banded-trousers-ivory-combo-straight-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-ivory-combo-straight-cropped-back-nf.jpg" },
        "wide:full": { front: "/catalog/banded-trousers/banded-trousers-ivory-combo-wide-full-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-ivory-combo-wide-full-back-nf.jpg" },
        "wide:cropped": { front: "/catalog/banded-trousers/banded-trousers-ivory-combo-wide-cropped-front.jpg", back: "/catalog/banded-trousers/banded-trousers-ivory-combo-wide-cropped-back.jpg" },
      },
      White: {
        "straight:cropped": { front: "/catalog/banded-trousers/banded-trousers-white-combo-straight-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-white-combo-straight-cropped-back-nf.jpg" },
        "wide:full": { front: "/catalog/banded-trousers/banded-trousers-white-combo-wide-full-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-white-combo-wide-full-back-nf.jpg" },
        "wide:cropped": { front: "/catalog/banded-trousers/banded-trousers-white-combo-wide-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-white-combo-wide-cropped-back-nf.jpg" },
      },
      Navy: {
        "straight:cropped": { front: "/catalog/banded-trousers/banded-trousers-navy-combo-straight-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-navy-combo-straight-cropped-back-nf.jpg" },
        "wide:full": { front: "/catalog/banded-trousers/banded-trousers-navy-combo-wide-full-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-navy-combo-wide-full-back-nf.jpg" },
        "wide:cropped": { front: "/catalog/banded-trousers/banded-trousers-navy-combo-wide-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-navy-combo-wide-cropped-back-nf.jpg" },
      },
      Burgundy: {
        "straight:cropped": { front: "/catalog/banded-trousers/banded-trousers-burgundy-combo-straight-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-burgundy-combo-straight-cropped-back-nf.jpg" },
        "wide:full": { front: "/catalog/banded-trousers/banded-trousers-burgundy-combo-wide-full-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-burgundy-combo-wide-full-back-nf.jpg" },
        "wide:cropped": { front: "/catalog/banded-trousers/banded-trousers-burgundy-combo-wide-cropped-front-nf.jpg", back: "/catalog/banded-trousers/banded-trousers-burgundy-combo-wide-cropped-back-nf.jpg" },
      },
    },
    defaultChanges: { leg_width: "wide", garment_length: "cropped" },
  },
  {
    slug: "wrap-top",
    name: "Wrap Shirt",
    category: "Shirt",
    price: 549,
    descriptor: "Asymmetric hem, shaped waist",
    gradient: ["#f2ede4", "#e6e0d6"],
    // 2026-12-13: the Wrap SHIRT replaces the old Wrap Top design on the same
    // slug (founder 2026-12-09). Photos: catalog-archive/2026-12-09-wrap-shirt/
    // FINAL-cropped. White is shown with NAVY trousers (white on white merged).
    // Base photo = long:normal, the SHIRT_PARAMS default, so no defaultChanges.
    image: "/catalog/wrap-top/wrap-shirt-ivory-long-normal-front.jpg",
    backImage: "/catalog/wrap-top/wrap-shirt-ivory-long-normal-back.jpg",
    colorImages: {
      Ivory: { front: "/catalog/wrap-top/wrap-shirt-ivory-long-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-ivory-long-normal-back.jpg" },
      White: { front: "/catalog/wrap-top/wrap-shirt-white-long-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-white-long-normal-back.jpg" },
      Navy: { front: "/catalog/wrap-top/wrap-shirt-navy-long-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-navy-long-normal-back.jpg" },
      Burgundy: { front: "/catalog/wrap-top/wrap-shirt-burgundy-long-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-burgundy-long-normal-back.jpg" },
    },
    comboImages: {
      Ivory: {
        "short:normal": { front: "/catalog/wrap-top/wrap-shirt-ivory-short-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-ivory-short-normal-back.jpg" },
        "short:longer": { front: "/catalog/wrap-top/wrap-shirt-ivory-short-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-ivory-short-longer-back.jpg" },
        "long:longer": { front: "/catalog/wrap-top/wrap-shirt-ivory-long-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-ivory-long-longer-back.jpg" },
      },
      White: {
        "short:normal": { front: "/catalog/wrap-top/wrap-shirt-white-short-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-white-short-normal-back.jpg" },
        "short:longer": { front: "/catalog/wrap-top/wrap-shirt-white-short-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-white-short-longer-back.jpg" },
        "long:longer": { front: "/catalog/wrap-top/wrap-shirt-white-long-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-white-long-longer-back.jpg" },
      },
      Navy: {
        "short:normal": { front: "/catalog/wrap-top/wrap-shirt-navy-short-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-navy-short-normal-back.jpg" },
        "short:longer": { front: "/catalog/wrap-top/wrap-shirt-navy-short-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-navy-short-longer-back.jpg" },
        "long:longer": { front: "/catalog/wrap-top/wrap-shirt-navy-long-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-navy-long-longer-back.jpg" },
      },
      Burgundy: {
        "short:normal": { front: "/catalog/wrap-top/wrap-shirt-burgundy-short-normal-front.jpg", back: "/catalog/wrap-top/wrap-shirt-burgundy-short-normal-back.jpg" },
        "short:longer": { front: "/catalog/wrap-top/wrap-shirt-burgundy-short-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-burgundy-short-longer-back.jpg" },
        "long:longer": { front: "/catalog/wrap-top/wrap-shirt-burgundy-long-longer-front.jpg", back: "/catalog/wrap-top/wrap-shirt-burgundy-long-longer-back.jpg" },
      },
    },
  },
  {
    slug: "pleated-trousers",
    name: "Pleated Trousers",
    category: "Pants",
    price: 619,
    descriptor: "Relaxed leg, pleated",
    gradient: ["#efe9df", "#e2ddd2"],
    image: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-wide-cropped-front.jpg",
    backImage: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-wide-cropped-back-v2.jpg",
    colorImages: {
      Ivory: { front: "/catalog/pleated-trousers/pleated-trousers-ivory-front-v3.jpg", back: "/catalog/pleated-trousers/pleated-trousers-ivory-back-v3.jpg" },
      White: { front: "/catalog/pleated-trousers/pleated-trousers-white-front-v3.jpg", back: "/catalog/pleated-trousers/pleated-trousers-white-back-v3.jpg" },
      Navy: { front: "/catalog/pleated-trousers/pleated-trousers-navy-front-v3.jpg", back: "/catalog/pleated-trousers/pleated-trousers-navy-back-v2.jpg" },
      Burgundy: { front: "/catalog/pleated-trousers/pleated-trousers-burgundy-front-v2.jpg", back: "/catalog/pleated-trousers/pleated-trousers-burgundy-back-v2.jpg" },
    },
    comboImages: {
      Ivory: {
        "straight:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-straight-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-wide-full-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-wide-full-back-v2.jpg" },
        "wide:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-wide-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-ivory-combo-wide-cropped-back-v2.jpg" },
      },
      White: {
        "straight:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-white-combo-straight-cropped-front-v2.jpg", back: "/catalog/pleated-trousers/pleated-trousers-white-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/pleated-trousers/pleated-trousers-white-combo-wide-full-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-white-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-white-combo-wide-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-white-combo-wide-cropped-back.jpg" },
      },
      Navy: {
        "straight:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-navy-combo-straight-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-navy-combo-straight-cropped-back.jpg" },
        "wide:full": { front: "/catalog/pleated-trousers/pleated-trousers-navy-combo-wide-full-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-navy-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-navy-combo-wide-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-navy-combo-wide-cropped-back.jpg" },
      },
      Burgundy: {
        "straight:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-burgundy-combo-straight-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-burgundy-combo-straight-cropped-back.jpg" },
        "wide:full": { front: "/catalog/pleated-trousers/pleated-trousers-burgundy-combo-wide-full-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-burgundy-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/pleated-trousers/pleated-trousers-burgundy-combo-wide-cropped-front.jpg", back: "/catalog/pleated-trousers/pleated-trousers-burgundy-combo-wide-cropped-back.jpg" },
      },
    },
    defaultChanges: { leg_width: "wide", garment_length: "cropped" },
  },
  {
    slug: "cargo-trousers",
    name: "Cargo Trousers",
    category: "Pants",
    price: 619,
    descriptor: "Wide leg, side pockets",
    gradient: ["#e9e2d2", "#ddd3bd"],
    image: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-wide-full-front.jpg",
    backImage: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-wide-full-back.jpg",
    colorImages: {
      Navy: { front: "/catalog/cargo-trousers/cargo-trousers-navy-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-navy-back-v4.jpg" },
      Ivory: { front: "/catalog/cargo-trousers/cargo-trousers-ivory-front-v2.jpg", back: "/catalog/cargo-trousers/cargo-trousers-ivory-back-v3.jpg" },
      Burgundy: { front: "/catalog/cargo-trousers/cargo-trousers-burgundy-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-burgundy-back-v3.jpg" },
      White: { front: "/catalog/cargo-trousers/cargo-trousers-white-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-white-back-v5.jpg" },
    },
    comboImages: {
      Navy: {
        "straight:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-navy-combo-straight-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-navy-combo-straight-cropped-back.jpg" },
        "wide:full": { front: "/catalog/cargo-trousers/cargo-trousers-navy-combo-wide-full-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-navy-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-navy-combo-wide-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-navy-combo-wide-cropped-back-v2.jpg" },
      },
      Ivory: {
        "straight:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-straight-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-straight-cropped-back.jpg" },
        "wide:full": { front: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-wide-full-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-wide-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-ivory-combo-wide-cropped-back.jpg" },
      },
      Burgundy: {
        "straight:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-burgundy-combo-straight-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-burgundy-combo-straight-cropped-back.jpg" },
        "wide:full": { front: "/catalog/cargo-trousers/cargo-trousers-burgundy-combo-wide-full-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-burgundy-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-burgundy-combo-wide-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-burgundy-combo-wide-cropped-back.jpg" },
      },
      White: {
        "straight:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-white-combo-straight-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-white-combo-straight-cropped-back-v2.jpg" },
        "wide:full": { front: "/catalog/cargo-trousers/cargo-trousers-white-combo-wide-full-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-white-combo-wide-full-back.jpg" },
        "wide:cropped": { front: "/catalog/cargo-trousers/cargo-trousers-white-combo-wide-cropped-front.jpg", back: "/catalog/cargo-trousers/cargo-trousers-white-combo-wide-cropped-back.jpg" },
      },
    },
    defaultChanges: { leg_width: "wide" },
  },
  {
    slug: "utility-shirt",
    name: "Tie-Waist Shirt",
    category: "Shirt",
    price: 549,
    descriptor: "Chest pockets, tie waist",
    gradient: ["#ede6d9", "#ddd4c4"],
    image: "/catalog/utility-shirt/utility-shirt-ivory-combo-short-longer-front-v2.jpg",
    backImage: "/catalog/utility-shirt/utility-shirt-ivory-combo-short-longer-back-v2.jpg",
    colorImages: {
      Ivory: { front: "/catalog/utility-shirt/utility-shirt-ivory-front-v6-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-ivory-back-v6-nf.jpg" },
      White: { front: "/catalog/utility-shirt/utility-shirt-white-front-v6-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-white-back-v6-nf.jpg" },
      Navy: { front: "/catalog/utility-shirt/utility-shirt-navy-front-v6-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-navy-back-v6-nf.jpg" },
      Burgundy: { front: "/catalog/utility-shirt/utility-shirt-burgundy-front-v6-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-burgundy-back-v6-nf.jpg" },
    },
    // "short:normal" isn't generated -- it's identical to colorImages above
    // (the existing photo's short sleeve + tie-waist length is the "short:normal"
    // option for this item).
    comboImages: {
      Ivory: {
        "long:normal": { front: "/catalog/utility-shirt/utility-shirt-ivory-combo-long-normal-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-ivory-combo-long-normal-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/utility-shirt/utility-shirt-ivory-combo-short-longer-front-v2.jpg", back: "/catalog/utility-shirt/utility-shirt-ivory-combo-short-longer-back-v2.jpg" },
        "long:longer": { front: "/catalog/utility-shirt/utility-shirt-ivory-combo-long-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-ivory-combo-long-longer-back-v2-nf.jpg" },
      },
      White: {
        "long:normal": { front: "/catalog/utility-shirt/utility-shirt-white-combo-long-normal-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-white-combo-long-normal-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/utility-shirt/utility-shirt-white-combo-short-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-white-combo-short-longer-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/utility-shirt/utility-shirt-white-combo-long-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-white-combo-long-longer-back-v2-nf.jpg" },
      },
      Navy: {
        "long:normal": { front: "/catalog/utility-shirt/utility-shirt-navy-combo-long-normal-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-navy-combo-long-normal-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/utility-shirt/utility-shirt-navy-combo-short-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-navy-combo-short-longer-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/utility-shirt/utility-shirt-navy-combo-long-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-navy-combo-long-longer-back-v2-nf.jpg" },
      },
      Burgundy: {
        "long:normal": { front: "/catalog/utility-shirt/utility-shirt-burgundy-combo-long-normal-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-burgundy-combo-long-normal-back-v2-nf.jpg" },
        "short:longer": { front: "/catalog/utility-shirt/utility-shirt-burgundy-combo-short-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-burgundy-combo-short-longer-back-v2-nf.jpg" },
        "long:longer": { front: "/catalog/utility-shirt/utility-shirt-burgundy-combo-long-longer-front-v2-nf.jpg", back: "/catalog/utility-shirt/utility-shirt-burgundy-combo-long-longer-back-v2-nf.jpg" },
      },
    },
    defaultChanges: { sleeve_length: "short", garment_length: "longer" },
  },
  // HIGH-NECK TOP, founder 2026-12-14 (her own design; images:
  // catalog-archive/2026-12-13-new-top/, generated from her real sample).
  // AED 549 = the shirt price (founder). Name checked against UAE autocomplete
  // ("high neck top"); copy by GPT. Category "Shirt" for fit notes, fabric and
  // the tech pack; its own sliders via paramSet "Top" (sleeve only, no length:
  // it is cropped to the waist by design). WHITE ONLY for now (founder), shown
  // with NAVY trousers (white on white merges). Closed back on the site
  // (founder: her sample's open back does not fit the brand).
  {
    slug: "high-neck-top",
    name: "High-Neck Top",
    category: "Shirt",
    paramSet: "Top",
    price: 549,
    descriptor: "High neck, tie waist",
    badge: "NEW",
    gradient: ["#f2ede4", "#e6e0d6"],
    image: "/catalog/high-neck-top/high-neck-top-white-front.jpg",
    backImage: "/catalog/high-neck-top/high-neck-top-white-back.jpg",
    colorImages: {
      White: { front: "/catalog/high-neck-top/high-neck-top-white-front.jpg", back: "/catalog/high-neck-top/high-neck-top-white-back.jpg" },
    },
    // "long" is the base photo (colorImages), never generated twice.
    comboImages: {
      White: {
        short: { front: "/catalog/high-neck-top/high-neck-top-white-combo-short-front.jpg", back: "/catalog/high-neck-top/high-neck-top-white-combo-short-back.jpg" },
      },
    },
  },
  // ZIP OVERSHIRT, founder 2026-12-06 (spec: planning/styling/design-knowledge.md
  // §14; images: catalog-archive/2026-12-06-zip-overshirt/). Category "Shirt"
  // for fit notes, fabric and the tech pack; its own sliders via paramSet
  // "Overshirt" (three-quarter/long sleeve x hip/long body). AED 699: above the
  // shirts on purpose (an overshirt is outerwear), same tailoring cost as a
  // shirt plus the zip. NOT in the set offer (sets.ts lists tops by slug).
  {
    slug: "zip-overshirt",
    name: "Zip Overshirt",
    category: "Shirt",
    paramSet: "Overshirt",
    price: 699,
    descriptor: "Metal zip, gathered cuffs and hem",
    gradient: ["#ede6d9", "#ddd4c4"],
    image: "/catalog/zip-overshirt/zip-overshirt-ivory-front.jpg",
    backImage: "/catalog/zip-overshirt/zip-overshirt-ivory-back.jpg",
    colorImages: {
      Ivory: { front: "/catalog/zip-overshirt/zip-overshirt-ivory-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-ivory-back.jpg" },
      White: { front: "/catalog/zip-overshirt/zip-overshirt-white-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-white-back.jpg" },
      Navy: { front: "/catalog/zip-overshirt/zip-overshirt-navy-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-navy-back.jpg" },
      Burgundy: { front: "/catalog/zip-overshirt/zip-overshirt-burgundy-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-burgundy-back.jpg" },
    },
    // "long:long" is the base photo (colorImages), never generated twice.
    comboImages: {
      Ivory: {
        "three-quarter:long": { front: "/catalog/zip-overshirt/zip-overshirt-ivory-combo-three-quarter-long-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-ivory-combo-three-quarter-long-back.jpg" },
        "long:hip": { front: "/catalog/zip-overshirt/zip-overshirt-ivory-combo-long-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-ivory-combo-long-hip-back.jpg" },
        "three-quarter:hip": { front: "/catalog/zip-overshirt/zip-overshirt-ivory-combo-three-quarter-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-ivory-combo-three-quarter-hip-back.jpg" },
      },
      White: {
        "three-quarter:long": { front: "/catalog/zip-overshirt/zip-overshirt-white-combo-three-quarter-long-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-white-combo-three-quarter-long-back.jpg" },
        "long:hip": { front: "/catalog/zip-overshirt/zip-overshirt-white-combo-long-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-white-combo-long-hip-back.jpg" },
        "three-quarter:hip": { front: "/catalog/zip-overshirt/zip-overshirt-white-combo-three-quarter-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-white-combo-three-quarter-hip-back.jpg" },
      },
      Navy: {
        "three-quarter:long": { front: "/catalog/zip-overshirt/zip-overshirt-navy-combo-three-quarter-long-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-navy-combo-three-quarter-long-back.jpg" },
        "long:hip": { front: "/catalog/zip-overshirt/zip-overshirt-navy-combo-long-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-navy-combo-long-hip-back.jpg" },
        "three-quarter:hip": { front: "/catalog/zip-overshirt/zip-overshirt-navy-combo-three-quarter-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-navy-combo-three-quarter-hip-back.jpg" },
      },
      Burgundy: {
        "three-quarter:long": { front: "/catalog/zip-overshirt/zip-overshirt-burgundy-combo-three-quarter-long-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-burgundy-combo-three-quarter-long-back.jpg" },
        "long:hip": { front: "/catalog/zip-overshirt/zip-overshirt-burgundy-combo-long-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-burgundy-combo-long-hip-back.jpg" },
        "three-quarter:hip": { front: "/catalog/zip-overshirt/zip-overshirt-burgundy-combo-three-quarter-hip-front.jpg", back: "/catalog/zip-overshirt/zip-overshirt-burgundy-combo-three-quarter-hip-back.jpg" },
      },
    },
    defaultChanges: { sleeve_length: "long", garment_length: "long" },
  },
  // ⚠️ THE ABAYA, ADDED 2026-09-19. FIRST ITEM THAT IS NOT A SHIRT OR A PAIR OF
  // TROUSERS, and the first that ships with ONE colourway.
  //
  // ⚠️ BURGUNDY ONLY, AND THAT IS DELIBERATE, NOT UNFINISHED. colorImages is a
  // Partial record and DesignCustomizer gates the colour picker on
  // Object.hasOwn(item.colorImages, name), so the customizer simply offers the
  // one colour that exists. Navy, Ivory and White get added when their
  // photography exists; nothing else has to change when they do.
  //
  // ⚠️ 949 INCLUDES A SHAYLA, and it replaced 699 on 2026-09-27 because the
  // lay is 4-4.5m rather than 3-3.5. The cost article publishes this number and
  // BASE_PRICE_BY_CATEGORY above records it: change one, change both.
  // ⚠️ AND THE JOURNAL'S ARGUMENT CHANGED WITH IT, not just its number. The
  // cost article's whole pitch was "AED 699 sits below the AED 800 full-custom
  // floor and below the AED 800-3,000 boutiques". At 949 we are inside that band,
  // so that paragraph was rewritten rather than renumbered. A price rise in this
  // file is a copy job in blog.ts.
  //
  // ⚠️ THE DEFAULT COMBO IS maxi:narrow AND IS NOT IN comboImages. It falls
  // back to colorImages, same as every other item. The other three cells are
  // generated; see catalog-archive/2026-09-19-abaya for all 45 attempts and
  // planning/OPEN.md for what the garment actually is.
  {
    slug: "open-abaya",
    name: "Open Abaya",
    category: "Abaya",
    price: 999,
    descriptor: "Folded edge, open front",
    gradient: ["#f2ede4", "#e6e0d6"],
    image: "/catalog/abaya/abaya-ivory-front.jpg",
    backImage: "/catalog/abaya/abaya-ivory-back.jpg",
    colorImages: {
      Burgundy: { front: "/catalog/abaya/abaya-burgundy-front-v3-nf.jpg", back: "/catalog/abaya/abaya-burgundy-back-v3-nf.jpg" },
      // ⚠️ NAVY IS GENERATED, NOT PHOTOGRAPHED, and it is held to the burgundy
      // set's own measurements rather than to a description. See
      // scripts/catalog/colourways/generate-cell.mjs: each prompt is BUILT from
      // the burgundy cell it copies, so a midi cell cannot be told to reach the
      // floor -- which is exactly the mistake that cost $0.27 in bad backs.
      Navy: { front: "/catalog/abaya/abaya-navy-front-v3-nf.jpg", back: "/catalog/abaya/abaya-navy-back-v3-nf.jpg" },
      // ⚠️ IVORY IS STYLED DIFFERENTLY FROM THE OTHER COLOURWAYS AND THAT IS
      // DELIBERATE. Burgundy and Navy are shot over a plain slip; Ivory is shot
      // on a hijabi model over real catalogue pieces -- the buttoned dress under
      // the two MAXI cells, a navy shirt and wide-leg trousers under the two
      // MIDI ones. Founder, 2026-09-20: an ivory abaya over an ivory slip is
      // invisible, "otherwise it's useless", and the pairing doubles as the
      // cross-sell shot. The under-layer therefore CHANGES with the Length
      // slider, which she confirmed on purpose: "we could not have put a short
      // abaya on a long dress either way".
      Ivory: { front: "/catalog/abaya/abaya-ivory-front.jpg", back: "/catalog/abaya/abaya-ivory-back.jpg" },
    },
    comboImages: {
      Burgundy: {
        "maxi:wide": { front: "/catalog/abaya/abaya-burgundy-combo-maxi-wide-front-v3-nf.jpg", back: "/catalog/abaya/abaya-burgundy-combo-maxi-wide-back-v3-nf.jpg" },
        "midi:narrow": { front: "/catalog/abaya/abaya-burgundy-combo-midi-narrow-front-v3-nf.jpg", back: "/catalog/abaya/abaya-burgundy-combo-midi-narrow-back-v3-nf.jpg" },
        "midi:wide": { front: "/catalog/abaya/abaya-burgundy-combo-midi-wide-front-v3-nf.jpg", back: "/catalog/abaya/abaya-burgundy-combo-midi-wide-back-v3-nf.jpg" },
      },
      Navy: {
        "maxi:wide": { front: "/catalog/abaya/abaya-navy-combo-maxi-wide-front-v3-nf.jpg", back: "/catalog/abaya/abaya-navy-combo-maxi-wide-back-v3-nf.jpg" },
        "midi:narrow": { front: "/catalog/abaya/abaya-navy-combo-midi-narrow-front-v3-nf.jpg", back: "/catalog/abaya/abaya-navy-combo-midi-narrow-back-v3-nf.jpg" },
        "midi:wide": { front: "/catalog/abaya/abaya-navy-combo-midi-wide-front-v3-nf.jpg", back: "/catalog/abaya/abaya-navy-combo-midi-wide-back-v3-nf.jpg" },
      },
      Ivory: {
        "maxi:wide": { front: "/catalog/abaya/abaya-ivory-combo-maxi-wide-front-nf.jpg", back: "/catalog/abaya/abaya-ivory-combo-maxi-wide-back-nf.jpg" },
        "midi:narrow": { front: "/catalog/abaya/abaya-ivory-combo-midi-narrow-front-nf.jpg", back: "/catalog/abaya/abaya-ivory-combo-midi-narrow-back-nf.jpg" },
        "midi:wide": { front: "/catalog/abaya/abaya-ivory-combo-midi-wide-front-nf.jpg", back: "/catalog/abaya/abaya-ivory-combo-midi-wide-back-nf.jpg" },
      },
    },
    // ⚠️ THE BASE PHOTO IS maxi:narrow, NOT THE CATEGORY DEFAULT. Left off,
    // defaultChangesForCategory("Abaya") resolves to maxi:WIDE and
    // verify-catalog.mjs correctly failed the build, because the grid hero
    // then pointed at a cell that is not this photograph. The photographed
    // base is the NARROW sleeve, so it is declared here.
    //
    // ⚠️ IT RESOLVES BY `defaultIndex`, NOT by the first option -- this comment
    // claimed "the first option of each render slider" and that is wrong. Both
    // ABAYA_PARAMS sliders carry defaultIndex 1, so the default is the SECOND
    // option of each: maxi, wide. The number was right for the wrong reason,
    // and the wrong reason was copied into the Buttoned Abaya's comment before
    // anyone checked defaultChangesForCategory.
    defaultChanges: { garment_length: "maxi", sleeve_width: "narrow" },
  },
  // ⚠️ THE SECOND ABAYA, AND IT IS A DIFFERENT PRODUCT, NOT A VARIANT.
  // category stays "Abaya" for pricing and fabric, but `paramSet` sends it to
  // ABAYA_JACKET_PARAMS: this one customises LENGTH x CLOSURE, while the Open
  // Abaya customises LENGTH x SLEEVE WIDTH. Before paramKeyFor() existed the
  // sliders were keyed by category alone and these two could not coexist.
  //
  // ⚠️ CLOSURE COUNT IS NOT DECORATION, AND THE PHOTOGRAPHY DEPENDS ON IT.
  // Founder, 2026-09-19: the five-closure option "is meant for people who want
  // to cover more so we need to show that it closes properly and covers more".
  // So FOUR is photographed WORN OPEN and FIVE is photographed WORN CLOSED.
  // They are different photographs, not the same frame with an extra bar.
  //
  // ⚠️ THE BACKS ARE SHARED ACROSS CLOSURE COUNTS -- her observation, and it
  // halves the shoot. The back is one unbroken panel with no closures on it, so
  // maxi:4 and maxi:5 use the SAME back file, and so do midi:4 and midi:5.
  // Four fronts plus two backs is six photographs per colourway, not eight.
  //
  // ⚠️ COLOURWAYS ARE NEW PHOTOGRAPHS, NOT RECOLOURS -- superseding the
  // September "Photoshop" plan. Founder, 2026-10-11: no White on either abaya
  // or the dresses, and every colour and every design cell gets its own pose
  // and a realistic expression (a recolour of the same frame "shows tooooo ai").
  // Garment shape is copied from the ivory cell of the same design and the
  // colour is toned onto the real swatch: scripts/catalog/colourways/pose-gen.mjs.
  {
    slug: "buttoned-abaya",
    name: "Buttoned Abaya",
    category: "Abaya",
    paramSet: "AbayaJacket",
    // 949 INCLUDING A SHAYLA, moved off 699 alongside the Open Abaya on
    // 2026-09-27. Deliberately the same as the Open Abaya -- same cloth, the same
    // 4.5m lay, the same 90 AED tailoring, and cord-and-button closures that do
    // not move the cost. It follows her own positioning, "one price per piece
    // type, fabric and every option included": two abayas at two prices invites a
    // question the page cannot answer.
    //
    // ✅ SHAYLA INCLUDED WITH EVERY ABAYA, this one too. Founder, 2026-12-06:
    // "chaque abaya avec sheyla". (Was flagged unconfirmed since 2026-09-27.)
    price: 999,
    descriptor: "Frog closures, worn open or closed",
    gradient: ["#f2ede4", "#e6e0d6"],
    image: "/catalog/abaya-jacket/abaya-jacket-ivory-front-v1-wb.jpg",
    backImage: "/catalog/abaya-jacket/abaya-jacket-ivory-back-v1-wb.jpg",
    colorImages: {
      Ivory: { front: "/catalog/abaya-jacket/abaya-jacket-ivory-front-v1-wb.jpg", back: "/catalog/abaya-jacket/abaya-jacket-ivory-back-v1-wb.jpg" },
      Navy: { front: "/catalog/abaya-jacket/abaya-jacket-navy-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-navy-back-v3-nf.jpg" },
      Burgundy: { front: "/catalog/abaya-jacket/abaya-jacket-burgundy-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-burgundy-back-v3-nf.jpg" },
    },
    comboImages: {
      Ivory: {
        "maxi:5": { front: "/catalog/abaya-jacket/abaya-jacket-ivory-combo-maxi-5-front-v1-wb-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-ivory-combo-maxi-5-back-v1-wb-nf.jpg" },
        "midi:4": { front: "/catalog/abaya-jacket/abaya-jacket-ivory-combo-midi-4-front-v1-wb-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-ivory-combo-midi-4-back-v1-wb-nf.jpg" },
        "midi:5": { front: "/catalog/abaya-jacket/abaya-jacket-ivory-combo-midi-5-front-v1-wb-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-ivory-combo-midi-5-back-v1-wb-nf.jpg" },
      },
      Navy: {
        "maxi:5": { front: "/catalog/abaya-jacket/abaya-jacket-navy-combo-maxi-5-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-navy-back-v3-nf.jpg" },
        "midi:4": { front: "/catalog/abaya-jacket/abaya-jacket-navy-combo-midi-4-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-navy-midi-back-v3-nf.jpg" },
        "midi:5": { front: "/catalog/abaya-jacket/abaya-jacket-navy-combo-midi-5-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-navy-midi-back-v3-nf.jpg" },
      },
      Burgundy: {
        "maxi:5": { front: "/catalog/abaya-jacket/abaya-jacket-burgundy-combo-maxi-5-front-v4-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-burgundy-back-v3-nf.jpg" },
        "midi:4": { front: "/catalog/abaya-jacket/abaya-jacket-burgundy-combo-midi-4-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-burgundy-midi-back-v3-nf.jpg" },
        "midi:5": { front: "/catalog/abaya-jacket/abaya-jacket-burgundy-combo-midi-5-front-v3-nf.jpg", back: "/catalog/abaya-jacket/abaya-jacket-burgundy-midi-back-v3-nf.jpg" },
      },
    },
    // The photographed base is the LONG one worn OPEN, which is maxi:4, and
    // that is ALSO what the sliders resolve to on their own -- both
    // ABAYA_JACKET_PARAMS declare defaultIndex 1. So this line is a no-op
    // today and it is kept deliberately: reorder an option list or move a
    // defaultIndex and the resolved default silently becomes a cell nobody
    // photographed, which is how the Open Abaya broke the build on 2026-09-19.
    // Declaring the base out loud costs nothing and survives that edit.
    //
    // ⚠️ THE DEFAULT IS `defaultIndex`, NOT the first option. This comment
    // said "first option" and so did the Open Abaya's above; both were wrong
    // and the right answer only happened to agree. See defaultChangesForCategory.
    defaultChanges: { garment_length: "maxi", closure: "4" },
  },

  {
    slug: "slip-dress",
    name: "Slip Dress",
    category: "Dress",
    // ⚠️ PRICE 699, AND IT IS THE SAME ON BOTH DRESSES ON PURPOSE. Founder,
    // 2026-09-27, up from 649 in the same pass that took the abayas to 949. The
    // "same on both" is hers too, 2026-09-20, after the first proposal priced
    // them 599 and 699: "why are both dresses 100 aed difference???" She was
    // right -- the real cost gap is about 30 AED of tailoring on identical cloth,
    // and the 100 came from rounding each to a clean number. Both inputs are
    // QUOTED, not estimated: 2.5-3m of cloth (founder and tailor independently)
    // and 90 to make (the tailor's "abaya and dress" rate, which covers both of
    // ours). At 2.75m that is 59.8%, alongside pants at 60.5%. 799 was proposed
    // and put back down the same day -- see BASE_PRICE_BY_CATEGORY for why.
    // Change one, change the other, and change margins.mjs with them.
    price: 849,
    descriptor: "Sleeveless, cut to fall",
    gradient: ["#f5f0e8", "#e8e4dc"],
    // ⚠️ SLEEVELESS, ALWAYS, AND THERE IS NO SLEEVE SLIDER FOR A DRESS. Both
    // dresses are sleeveless on every neckline and every length.
    // ⚠️ NO POCKETS ON THIS ONE, deliberately: it is fitted straight through
    // the hip and a pocket bag in linen bulges there. The buttoned dress has
    // them because its skirt flares away from the body.
    // ⚠️ AND THE ZIP IS IN THE LEFT SIDE SEAM, invisible in every photograph,
    // so it exists only if the tailor sheet says so. Linen does not stretch.
    image: "/catalog/slip-dress/slip-dress-ivory-front-v1.jpg",
    backImage: "/catalog/slip-dress/slip-dress-ivory-back-v1.jpg",
    colorImages: {
      Ivory: { front: "/catalog/slip-dress/slip-dress-ivory-front-v1.jpg", back: "/catalog/slip-dress/slip-dress-ivory-back-v1.jpg" },
      Navy: { front: "/catalog/slip-dress/slip-dress-navy-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-navy-back-v3-nf.jpg" },
      Burgundy: { front: "/catalog/slip-dress/slip-dress-burgundy-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-burgundy-back-v3-nf.jpg" },
    },
    comboImages: {
      Ivory: {
        "v:maxi": { front: "/catalog/slip-dress/slip-dress-ivory-combo-v-maxi-front-v1-nf.jpg", back: "/catalog/slip-dress/slip-dress-ivory-combo-v-maxi-back-v1-nf.jpg" },
        "round:midi": { front: "/catalog/slip-dress/slip-dress-ivory-combo-round-midi-front-v1-nf.jpg", back: "/catalog/slip-dress/slip-dress-ivory-combo-round-midi-back-v1-nf.jpg" },
        "v:midi": { front: "/catalog/slip-dress/slip-dress-ivory-combo-v-midi-front-v1-nf.jpg", back: "/catalog/slip-dress/slip-dress-ivory-combo-v-midi-back-v1-nf.jpg" },
      },
      Navy: {
        "v:maxi": { front: "/catalog/slip-dress/slip-dress-navy-combo-v-maxi-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-navy-back-v3-nf.jpg" },
        "round:midi": { front: "/catalog/slip-dress/slip-dress-navy-combo-round-midi-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-navy-midi-back-v3-nf.jpg" },
        "v:midi": { front: "/catalog/slip-dress/slip-dress-navy-combo-v-midi-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-navy-midi-back-v3-nf.jpg" },
      },
      Burgundy: {
        "v:maxi": { front: "/catalog/slip-dress/slip-dress-burgundy-combo-v-maxi-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-burgundy-back-v3-nf.jpg" },
        "round:midi": { front: "/catalog/slip-dress/slip-dress-burgundy-combo-round-midi-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-burgundy-midi-back-v3-nf.jpg" },
        "v:midi": { front: "/catalog/slip-dress/slip-dress-burgundy-combo-v-midi-front-v3-nf.jpg", back: "/catalog/slip-dress/slip-dress-burgundy-midi-back-v3-nf.jpg" },
      },
    },
    // ⚠️ THE BACKS ARE SHARED ACROSS NECKLINES -- her call, and it is why each
    // back file is referenced twice. The back is the same plain curve whichever
    // neck the front has, so the neckline axis multiplies FRONTS ONLY: 2 fronts
    // + 1 back per length = 6 frames per colourway, not 8.
    defaultChanges: { neckline: "round", garment_length: "maxi" },
  },

  {
    slug: "buttoned-dress",
    name: "Buttoned Dress",
    category: "Dress",
    // ⚠️ PRICE 699, AND IT IS THE SAME ON BOTH DRESSES ON PURPOSE. Founder,
    // 2026-09-27, up from 649 in the same pass that took the abayas to 949. The
    // "same on both" is hers too, 2026-09-20, after the first proposal priced
    // them 599 and 699: "why are both dresses 100 aed difference???" She was
    // right -- the real cost gap is about 30 AED of tailoring on identical cloth,
    // and the 100 came from rounding each to a clean number. Both inputs are
    // QUOTED, not estimated: 2.5-3m of cloth (founder and tailor independently)
    // and 90 to make (the tailor's "abaya and dress" rate, which covers both of
    // ours). At 2.75m that is 59.8%, alongside pants at 60.5%. 799 was proposed
    // and put back down the same day -- see BASE_PRICE_BY_CATEGORY for why.
    // Change one, change the other, and change margins.mjs with them.
    price: 849,
    descriptor: "Sleeveless, buttons to the hem, with pockets",
    gradient: ["#f5f0e8", "#e8e4dc"],
    // ⚠️ SLEEVELESS, ALWAYS. The neckline choice is ROUND (buttons running
    // right up to the neckline) or V (a pointed shirt collar with the buttons
    // starting below the V).
    // ⚠️ POCKETS ARE STANDARD HERE, NEVER AN OPTION -- as a slider they would
    // double the shoot. The model has her hands in them in every frame,
    // because a side-seam pocket is invisible in a straight-on photograph and
    // an unseen feature is one nobody pays for.
    image: "/catalog/buttoned-dress/buttoned-dress-ivory-front-v1.jpg",
    backImage: "/catalog/buttoned-dress/buttoned-dress-ivory-back-v1.jpg",
    colorImages: {
      Ivory: { front: "/catalog/buttoned-dress/buttoned-dress-ivory-front-v1.jpg", back: "/catalog/buttoned-dress/buttoned-dress-ivory-back-v1.jpg" },
      Navy: { front: "/catalog/buttoned-dress/buttoned-dress-navy-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-navy-back-v3-nf.jpg" },
      Burgundy: { front: "/catalog/buttoned-dress/buttoned-dress-burgundy-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-burgundy-back-v3-nf.jpg" },
    },
    comboImages: {
      Ivory: {
        "v:maxi": { front: "/catalog/buttoned-dress/buttoned-dress-ivory-combo-v-maxi-front-v1-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-ivory-combo-v-maxi-back-v1-nf.jpg" },
        "round:midi": { front: "/catalog/buttoned-dress/buttoned-dress-ivory-combo-round-midi-front-v1-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-ivory-combo-round-midi-back-v1-nf.jpg" },
        "v:midi": { front: "/catalog/buttoned-dress/buttoned-dress-ivory-combo-v-midi-front-v1-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-ivory-combo-v-midi-back-v1-nf.jpg" },
      },
      Navy: {
        "v:maxi": { front: "/catalog/buttoned-dress/buttoned-dress-navy-combo-v-maxi-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-navy-back-v3-nf.jpg" },
        "round:midi": { front: "/catalog/buttoned-dress/buttoned-dress-navy-combo-round-midi-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-navy-midi-back-v3-nf.jpg" },
        "v:midi": { front: "/catalog/buttoned-dress/buttoned-dress-navy-combo-v-midi-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-navy-midi-back-v3-nf.jpg" },
      },
      Burgundy: {
        "v:maxi": { front: "/catalog/buttoned-dress/buttoned-dress-burgundy-combo-v-maxi-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-burgundy-back-v3-nf.jpg" },
        "round:midi": { front: "/catalog/buttoned-dress/buttoned-dress-burgundy-combo-round-midi-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-burgundy-midi-back-v3-nf.jpg" },
        "v:midi": { front: "/catalog/buttoned-dress/buttoned-dress-burgundy-combo-v-midi-front-v3-nf.jpg", back: "/catalog/buttoned-dress/buttoned-dress-burgundy-midi-back-v3-nf.jpg" },
      },
    },
    // ⚠️ THE BACKS ARE SHARED ACROSS NECKLINES -- her call, and it is why each
    // back file is referenced twice. The back is the same plain curve whichever
    // neck the front has, so the neckline axis multiplies FRONTS ONLY: 2 fronts
    // + 1 back per length = 6 frames per colourway, not 8.
    defaultChanges: { neckline: "round", garment_length: "maxi" },
  },

  // ZIP SKIRT, founder 2026-12-09 (images: catalog-archive/2026-12-07-zip-skirt/,
  // faces cropped below the nose except the Ivory cover pair, as every piece).
  // AED 649: the designer's suggestion, approved by the founder 2026-12-09.
  // Category "Skirt" with its own sliders (SKIRT_PARAMS: midi/maxi x slim/straight).
  // ⚠️ THREE COLOURS, NO WHITE: white linen is see-through on a skirt (founder
  // 2026-12-09). It may come back later with a free separate cotton slip; until
  // then the absence of White in colorImages is what keeps it off the page AND
  // what makes the server refuse it (pricing.ts colorsFor).
  {
    slug: "zip-skirt",
    name: "Zip Skirt",
    category: "Skirt",
    price: 649,
    descriptor: "Slit height of your choice",
    gradient: ["#ede6d9", "#ddd4c4"],
    image: "/catalog/zip-skirt/zip-skirt-ivory-front.jpg",
    backImage: "/catalog/zip-skirt/zip-skirt-ivory-back.jpg",
    colorImages: {
      Ivory: { front: "/catalog/zip-skirt/zip-skirt-ivory-front.jpg", back: "/catalog/zip-skirt/zip-skirt-ivory-back.jpg" },
      Navy: { front: "/catalog/zip-skirt/zip-skirt-navy-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-navy-back-nf.jpg" },
      Burgundy: { front: "/catalog/zip-skirt/zip-skirt-burgundy-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-burgundy-back-nf.jpg" },
    },
    // "midi:slim" is the base photo (colorImages), never generated twice.
    comboImages: {
      Ivory: {
        "midi:straight": { front: "/catalog/zip-skirt/zip-skirt-ivory-combo-midi-straight-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-ivory-combo-midi-straight-back-nf.jpg" },
        "maxi:slim": { front: "/catalog/zip-skirt/zip-skirt-ivory-combo-maxi-slim-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-ivory-combo-maxi-slim-back-nf.jpg" },
        "maxi:straight": { front: "/catalog/zip-skirt/zip-skirt-ivory-combo-maxi-straight-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-ivory-combo-maxi-straight-back-nf.jpg" },
      },
      Navy: {
        "midi:straight": { front: "/catalog/zip-skirt/zip-skirt-navy-combo-midi-straight-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-navy-combo-midi-straight-back-nf.jpg" },
        "maxi:slim": { front: "/catalog/zip-skirt/zip-skirt-navy-combo-maxi-slim-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-navy-combo-maxi-slim-back-nf.jpg" },
        "maxi:straight": { front: "/catalog/zip-skirt/zip-skirt-navy-combo-maxi-straight-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-navy-combo-maxi-straight-back-nf.jpg" },
      },
      Burgundy: {
        "midi:straight": { front: "/catalog/zip-skirt/zip-skirt-burgundy-combo-midi-straight-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-burgundy-combo-midi-straight-back-nf.jpg" },
        "maxi:slim": { front: "/catalog/zip-skirt/zip-skirt-burgundy-combo-maxi-slim-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-burgundy-combo-maxi-slim-back-nf.jpg" },
        "maxi:straight": { front: "/catalog/zip-skirt/zip-skirt-burgundy-combo-maxi-straight-front-nf.jpg", back: "/catalog/zip-skirt/zip-skirt-burgundy-combo-maxi-straight-back-nf.jpg" },
      },
    },
  },
];

// ⚠️ HIDDEN PIECES: kept in the file (photos, sliders, construction all ready)
// but filtered out of `catalog`, so every consumer drops them at once: no page
// (generateStaticParams -> 404), no catalogue card, no sitemap/feeds/llms.txt,
// no Complete-your-look card, and the SERVER PRICING refuses the slug, so it
// cannot be ordered even from a stale cart. Founder 2026-12-09: Zip Overshirt
// hidden "until we do the proper testing" (staging test checkout, tailor
// sample, 30C wash test of the zip). It had gone live on 2026-12-07 untested.
export const HIDDEN_SLUGS = new Set<string>(["zip-overshirt"]);

export const catalog: CatalogItem[] = ALL_ITEMS.filter((i) => !HIDDEN_SLUGS.has(i.slug));

// ⚠️ WHAT A PIECE INCLUDES, BY CATEGORY -- so every abaya carries the shayla,
// including any abaya added later, without anyone remembering to tick a box.
// Founder, 2026-10-11: "the sheyla should appear in every abaya". It is part of
// the 949, not a gift ("Abaya 949 + sheila", 2026-09-27), and it is cut from the
// same linen in the colour chosen for the abaya. Size is hers, the same day:
// 68 x 180 cm finished, 0.9m of cloth (planning/margins.mjs).
// ⚠️ THE TECH PACK PRINTS THIS. If it only lived on the product page, the
// tailor would never be told to cut one and the paid-for piece would not ship.
export type IncludedPiece = {
  name: string;
  /** One line for the tailor: size, cloth, finish. */
  spec: string;
  /** Product photo per colour; a colour missing here shows no photo, never another colour's. */
  images: Partial<Record<string, string>>;
};

export const SHAYLA: IncludedPiece = {
  name: "Shayla",
  spec: "68 x 180 cm finished, same linen and same colour as the abaya, narrow hand-rolled hem on all four edges",
  images: {
    Ivory: "/catalog/shayla/shayla-ivory-v1.jpg",
    Navy: "/catalog/shayla/shayla-navy-v1.jpg",
    Burgundy: "/catalog/shayla/shayla-burgundy-v1.jpg",
  },
};

export function includedWith(category: string | null | undefined): IncludedPiece[] {
  return category === "Abaya" ? [SHAYLA] : [];
}

// ⚠️ COMPLETE YOUR LOOK: CURATED, NEVER COMPUTED. Founder, 2026-10-11: "we need
// to build the complete your look on every single product page". OPEN.md
// complete-your-look: a "same category" rule would show four shirts under a
// shirt, which is a size chart, not a look. First picks follow what the
// photographs already wear underneath (navy shirt + wide-leg under the abaya,
// a slip under the open abaya, ivory wide-leg under the buttoned abaya); she
// edits this list, nothing else. Only slugs that exist in `catalog` render.
// ⚠️ HER STYLING RULE, 2026-10-11: structure balances the open one, plain
// balances the closed one. Buttoned Dress <-> Open Abaya; Slip Dress <->
// Buttoned Abaya. Never Buttoned Dress with Buttoned Abaya.
// ORDER RULE, founder 2026-11-11: 1) the matching set piece, 2) another top or
// trouser, 3) an abaya. Sets: Oversized Shirt + Relaxed (wide-leg) Trousers,
// Peplum Blouse + Banded, Wrap Top + Pleated, Utility Shirt + Cargo.
export const COMPLETE_THE_LOOK: Record<string, string[]> = {
  "oversized-shirt": ["wide-leg-trousers", "pleated-trousers", "open-abaya"],
  "structured-blouse": ["banded-trousers", "wide-leg-trousers", "buttoned-abaya"],
  "wrap-top": ["pleated-trousers", "wide-leg-trousers", "open-abaya"],
  "utility-shirt": ["cargo-trousers", "banded-trousers", "buttoned-abaya"],
  "wide-leg-trousers": ["oversized-shirt", "structured-blouse", "buttoned-abaya"],
  "banded-trousers": ["structured-blouse", "utility-shirt", "open-abaya"],
  "pleated-trousers": ["wrap-top", "oversized-shirt", "open-abaya"],
  "cargo-trousers": ["utility-shirt", "oversized-shirt", "buttoned-abaya"],
  "open-abaya": ["buttoned-dress", "oversized-shirt", "wide-leg-trousers"],
  "buttoned-abaya": ["structured-blouse", "banded-trousers", "slip-dress"], // founder 2026-11-11: a matching set + the dress, like the open abaya
  "slip-dress": ["buttoned-abaya", "open-abaya"], // founder 2026-11-11: second card
  "buttoned-dress": ["open-abaya"],
  // ZIP SKIRT, 2026-12-09. The zip and slit are the focal point, so the top is
  // quiet: 1) the Oversized Shirt tucked in, as photographed; 2) the Peplum
  // Blouse, same dressy register; 3) the jacket the founder asked for = the
  // OPEN Abaya worn open (founder 2026-12-09, "it's fine"): no closures, so
  // nothing competes with the zip (her 2026-10-11 rule, two sets of fastenings
  // fight). One-way: the tops' lists are full, in the order she set 2026-11-11.
  "zip-skirt": ["oversized-shirt", "structured-blouse", "open-abaya"],
  // HIGH-NECK TOP, founder 2026-12-14 (fashion agent): tonal white. Relaxed
  // first (high waist meets the cropped hem), Cuffed second (detail at the
  // ankle, far from the knot). One-way: trouser lists stay as she set them.
  "high-neck-top": ["wide-leg-trousers", "banded-trousers"],
};

export function completeTheLook(slug: string): CatalogItem[] {
  return (COMPLETE_THE_LOOK[slug] ?? [])
    .map((s) => catalog.find((i) => i.slug === s))
    .filter((i): i is CatalogItem => Boolean(i) && i!.slug !== slug);
}
