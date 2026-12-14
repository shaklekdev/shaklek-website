/**
 * The visible product description: a short factual intro per product.
 *
 * Added 2026-12-07. Format from a benchmark of 11 real product pages
 * (planning/marketing/product-description-benchmark-2026-12.md): 2-3 plain
 * sentences (shape, details, how the linen feels), then lists. Only the INTRO
 * lives here. The "Choose" and "Ask for" lists are DERIVED in
 * components/ProductDescription.tsx from parameterSliders.ts and fitNotes.ts,
 * so they can never drift from what the page actually offers.
 *
 * Copy by GPT, checked by shaklek-marketing against the tailor specs and by an
 * independent audit against the catalogue PHOTOS (the photo wins). Source and
 * every revision: planning/marketing/seo-product-copy-2026-12/ (desc-list1.md,
 * final-audit.md). Founder facts used: Pleated wide = balloon shape (intended);
 * Buttoned Dress V comes with a shirt collar; abaya pieces worn underneath are
 * sold separately; belts never included (not mentioned, her call).
 *
 * ⚠️ If a garment's construction or its photos change, re-read its line. A
 * slug missing here simply renders no intro.
 */
export const PRODUCT_INTRO: Record<string, string> = {
  "oversized-shirt":
    "This linen shirt has a pointed collar, buttons down the front and dropped shoulders with roomy sleeves. A back pleat adds room to move, and the curved hem sits higher at the sides. The 100% linen is breathable and softens with washing.",
  "wide-leg-trousers":
    "These high-waisted linen trousers have a straight or wide leg and a cropped or full length. A pleat on each side shapes the front, and they fasten with a zip and button. The 100% linen feels light and breathable.",
  "structured-blouse":
    "This linen blouse has a deep V neckline with a band collar, a fitted waistband and a gathered peplum. It buttons all the way down the front. The sleeves are puffed at the shoulder; long sleeves gather into deep cuffs with three buttons, and short sleeves into a narrow band. The 100% linen feels soft and breathable.",
  "banded-trousers":
    "These linen trousers have a straight or wide leg and a cropped or full length. They fasten at the front with a zip and button, and are shaped at the back. A flat, turned-up cuff finishes each leg. The linen feels light and breathable.",
  "wrap-top":
    "This 100% linen shirt has a pointed collar and fronts that cross to the wearer’s left waist. Soft gathered folds sit there, and the shirt has a shaped waist and an asymmetric hem on both lengths. The linen softens with washing.",
  "high-neck-top":
    "This 100% linen top has a high stand collar, a front keyhole slit and a gathered seam under the bust. It is cropped to the waist, with a wide band that wraps around and ties at the front. Choose long sleeves with buttoned cuffs or loose short sleeves.",
  "pleated-trousers":
    "These linen trousers have a straight leg or a wide balloon shape, both narrowing towards the ankle, in a cropped or full length. Two deep pleats on each side shape the front, with roomy hips. They fasten with a zip and button. The linen feels breathable and soft.",
  "cargo-trousers":
    "These 100% linen trousers have a straight or wide leg and a cropped or full length. The waist has a drawstring tied in a bow, and two cargo pockets with buttoned flaps sit on the outer thighs. They feel light and soft.",
  "utility-shirt":
    "This linen shirt has a pointed collar and two chest pockets with buttoned flaps. A drawstring gathers the waist and ties in a bow at the front. Short sleeves have turned-up cuffs and long sleeves have buttoned cuffs. The linen is breathable and softens with washing.",
  "open-abaya":
    "This linen abaya comes in midi or maxi length, with narrow or wide sleeves. It has no collar; a wide flat band edges the front. It has dropped shoulders and deep cuffs turned outward. The linen feels light and breathable.",
  "buttoned-abaya":
    "This linen abaya comes in midi or maxi length, with a collarless neckline that opens into a V down to the first frog closure. It has four or five black frog closures fastening the front, which stays open below the last one. It has dropped shoulders. The linen feels soft and breathable.",
  "slip-dress":
    "This 100% linen slip dress has a sleeveless A-line shape, a high round neckline or a V neckline, and a midi or maxi length. It has no seam at the waist. The linen feels light and breathable.",
  "buttoned-dress":
    "This linen dress has a sleeveless shape, a round or V neckline, and a midi or maxi length. The V neckline comes with a pointed shirt collar; the round neckline has no collar. It is shaped at the waist, with small fabric-covered buttons down the front and pockets in the side seams. The linen is breathable and softens with washing.",
  "zip-skirt":
    "This skirt has a slim or straight shape and a midi or maxi length. A 4 cm straight waistband sits at the natural waist, with two front darts and an exposed centre-front zip that ends above an open slit of your choice. The 100% linen feels breathable and soft, and softens with washing.",
};
