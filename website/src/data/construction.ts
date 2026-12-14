// Construction detail per catalog garment and per customizer option.
//
// This is the text the tailor reads on the tech pack, and it is also what
// pins the technical-flat prompts in scripts/catalog/gen-flat.mjs -- one
// source, so the drawing and the written instruction cannot describe two
// different garments.
//
// PROVENANCE -- read this before treating any line here as a specification.
// These notes are derived from the catalog photography and each item's
// `descriptor` in catalog.ts, plus the construction details that were pinned
// in every image-generation prompt (CLAUDE.md 4b): cargo side pockets, simple
// welt back pockets with no flaps or buttons, a flat turned-up cuff that is
// never gathered or elasticated. They describe what the garment visibly IS.
//
// They are NOT measured from Shaklek's patterns, and they carry no seam
// allowance, stitch density or tolerance -- those belong to the tailor's own
// standard and are deliberately left blank on the tech pack rather than
// invented here. A confident wrong number costs a remake; a blank costs a
// question. Same reasoning as the warning at the top of sizeChart.ts.

/**
 * A construction detail. `view` says which technical flat it belongs on --
 * omitted means both. Without this the front flat gets told to draw the welt
 * back pockets, and the model obliges.
 */
export type ConstructionDetail = { text: string; view?: "front" | "back" };

export type ConstructionNotes = {
  /** One line naming the garment's defining construction, for the flat prompt. */
  silhouette: string;
  /** Details that must survive on every drawing and be built on every unit. */
  details: ConstructionDetail[];
};

export const ITEM_CONSTRUCTION: Record<string, ConstructionNotes> = {
  // From the founder-corrected tailor sheets (planning/tailor-specs/sent/*-MAXI.jpg).
  "open-abaya": {
    silhouette: "Open abaya with no neckline and no closures, sweeping wider to the hem",
    details: [
      { text: "No neckline, no collar, no lapel: two front panels hang free, always worn open" },
      { text: "Front edge folded back to the OUTSIDE in one continuous band, up the front, round the back neck, down to the hem; not sewn on, no interfacing" },
      { text: "Shoulder seam dropped about 6 cm down the arm; set-in sleeve" },
      { text: "Deep cuff: sleeve end turned back to the outside" },
      { text: "Back is one panel: no seam, no vent, no slit", view: "back" },
      { text: "Plain hem, no band, no turn-up" },
    ],
  },
  "buttoned-abaya": {
    silhouette: "Straight-column abaya with four black cord closures, worn open or closed",
    details: [
      { text: "Round collarless neck, then a V wide at the neck tapering to a point at the first closure bar", view: "front" },
      { text: "Four short flat bars of BLACK cord, each with a small BLACK button, about a fifth of the body width; open below the last bar", view: "front" },
      { text: "Shoulder seam dropped about 6 cm down the arm; set-in sleeve; plain soft sleeve end, no cuff" },
      { text: "Back is one unbroken panel: no yoke, no seam, no vent, no closures", view: "back" },
      { text: "Straight horizontal hem, soft edge, no band" },
    ],
  },
  // Written 2026-11-13 from the catalogue photographs (navy, round:maxi).
  "slip-dress": {
    silhouette: "Sleeveless A-line maxi dress, high round neck, falling straight from the bust",
    details: [
      { text: "High round neckline, no collar" },
      { text: "Sleeveless with cut-in armholes, faced" },
      { text: "Centre-front seam from the neckline to the hem", view: "front" },
      { text: "Centre-back seam, shoulder to hem", view: "back" },
      { text: "No waist seam, no belt; A-line skirt widening to the hem" },
    ],
  },
  "buttoned-dress": {
    silhouette: "Sleeveless fit-and-flare maxi dress with a seamed waist and buttons to the hem",
    details: [
      { text: "Round neckline, no collar, sleeveless with faced armholes" },
      { text: "Seamed waist at the natural waist, front and back" },
      { text: "Small fabric-covered buttons close together down the centre front; the dress opens at the bottom below the last button", view: "front" },
      { text: "Side-seam pockets in the skirt" },
      { text: "Back bodice with a centre-back seam; WIDE flared skirt, as in the website photo", view: "back" },
      // ⚠️ FIT, founder 2026-11-13 after the first test piece came back wrong.
      { text: "FITTED bodice: bust darts and waist darts front, darts at the back. Not straight, not loose" },
      { text: "Armhole CLOSE to the body, cut in like the website photo (narrow shoulder): lies flat at the side, NO gap. Not higher, just close" },
      { text: "Small buttons close together on a NARROW button stand, loops in thin ELASTIC cord (same colour) so the closure is soft, not rigid; no interfacing in the stand; open at the bottom below the last button", view: "front" },
      { text: "NO SKIN between the buttons: a small band of the same linen, 3-4 cm wide, sewn BEHIND the left front edge for the whole length of the buttons; outside look unchanged", view: "front" },
      { text: "SMALL pockets: opening just big enough for a hand, bag hand-deep, flat" },
    ],
  },
  "oversized-shirt": {
    silhouette: "Relaxed straight-cut shirt, dropped shoulder, no waist shaping",
    // Corrected 2026-11-13 against the catalogue photographs (founder): the
    // back photo shows a ROUNDED shirt-tail hem with shorter sides, a straight
    // back yoke, a centre-back box pleat and a buttoned sleeve placket. This
    // entry said "Straight hem, equal front and back" and "Convertible collar",
    // and it pins the flat prompts, so the generated back flats came out
    // straight-hemmed too. The photograph wins.
    details: [
      { text: "Full-length front placket with buttons", view: "front" },
      { text: "Pointed shirt collar on a collar stand, soft (light or no interfacing)" },
      { text: "Dropped shoulder seam sitting below the natural shoulder point" },
      { text: "Straight back yoke, shoulder to shoulder", view: "back" },
      { text: "Centre-back box pleat below the yoke", view: "back" },
      { text: "Long sleeve: buttoned sleeve placket and buttoned cuff" },
      { text: "Rounded shirt-tail hem, sides shorter than centre front and back" },
    ],
  },
  // ⚠️ Corrected 2026-11-13 against the catalogue photographs. The blouse entry
  // described a different garment ("single dart pair, no princess seam, set-in
  // sleeve, straight hem"); the photos show front waist darts, back princess seams, a waistband, a
  // gathered peplum and puff sleeves. The photograph wins.
  "structured-blouse": {
    silhouette: "Fitted blouse: front waist darts, back princess seams, seamed waistband, gathered peplum, puff sleeves",
    details: [
      { text: "Band (mandarin) collar, open in a deep V below it — no buttons in the V", view: "front" },
      { text: "Front: one vertical waist dart each side, from under the bust to the waistband", view: "front" },
      { text: "Back: princess seams from the shoulders to the waistband", view: "back" },
      { text: "Separate waistband seamed at the natural waist, front and back" },
      { text: "Gathered peplum below the waistband" },
      { text: "Buttons down the centre front from the bottom of the V through the waistband and peplum", view: "front" },
      { text: "Puff sleeve gathered at the head. Short: gathered into a narrow band. Long: gathered into a deep cuff with 3 buttons. If the customer asks for a wider upper arm, lengthen the band as well" },
    ],
  },
  // 2026-12-13: the Wrap SHIRT replaces the old Wrap Top on this slug. Read off
  // the approved photographs (catalog-archive/2026-12-09-wrap-shirt/FINAL-cropped)
  // and design-knowledge.md 16.1. The photo wins over the brief. No sample yet:
  // the tailor confirms the waist shaping and the closure on the first one.
  "wrap-top": {
    silhouette: "Linen wrap shirt: shirt collar, fronts crossing diagonally to the wearer's left waist, shaped waist, no centre button line",
    details: [
      { text: "Pointed shirt collar on a stand, worn open", view: "front" },
      { text: "Right front crosses diagonally from the collar to the wearer's LEFT side of the waist; full under-front behind it, so nothing opens", view: "front" },
      { text: "Small buttons visible on the under-front at the top of the V, mid-chest", view: "front" },
      { text: "Soft gathered folds fan out from the wearer's left side waist, gathered into the edge of the crossing front; NO button visible there (photographed). Closure under it: tailor to confirm (hidden button or press stud)", view: "front" },
      { text: "Waist shaped all round; back has a yoke and is taken in at the waist (darts), otherwise plain", view: "back" },
      { text: "Straight grain, NOT bias cut; the diagonal front edge is stay-taped" },
      { text: "Normal length: covers the hip, hem slightly longer on one side. Longer: asymmetric hem falling lower on one side, to the upper thigh" },
      { text: "Long sleeve: buttoned shirt cuff. Short sleeve: turned-up cuff" },
      { text: "No pockets, no tie, no sash, no drawstring" },
    ],
  },
  // Founder 2026-12-09, as photographed (catalog-archive/2026-12-07-zip-skirt/).
  // ⚠️ The photographs supersede design-knowledge.md §15 (that proposal had an
  // off-centre zip opening from the hem; she chose a centre-front zip with a
  // FIXED stop and a permanent slit below it).
  "zip-skirt": {
    silhouette: "High-waist linen skirt, centre-front zip, permanent front slit below it; slim (narrows to the hem) or straight (column)",
    details: [
      { text: "4cm straight waistband at the natural waist, light fusible", view: "front" },
      { text: "ONE exposed fine metal zip, CENTRE FRONT, from the top of the waistband down to a FIXED bottom stop: the slider pulls from the TOP only, NO slider or opening at the bottom. Champagne on Ivory, silver on Navy, gold on Burgundy", view: "front" },
      { text: "Zip end height = the SLIT HEIGHT, chosen by the customer and confirmed at measurement. Photographed default: midi just above the knee, maxi just below the knee", view: "front" },
      { text: "Permanent open slit from the zip stop to the hem, straight edges, faced with self fabric (the facing shows inside the slit)", view: "front" },
      { text: "Two front darts", view: "front" },
      { text: "Plain back: one centre-back seam waistband to hem, two back darts. NO zip, NO slit, NO vent at the back", view: "back" },
      { text: "No pockets. Unlined. Pre-wash the linen AND the zip tape (wash test at 30C before the first sale)", view: "front" },
    ],
  },
  // Founder 2026-12-14, her own sample + the approved photos
  // (catalog-archive/2026-12-13-new-top/). Closed back on purpose: her sample
  // has an open back, the site version does not (founder).
  "high-neck-top": {
    silhouette: "Cropped linen top, high stand collar, front keyhole, gathered under the bust, wide tie band wrapped round the waist",
    details: [
      { text: "High stand collar closing at the throat (closure at the back of the collar: tailor to confirm, as on the sample)", view: "front" },
      { text: "Narrow vertical keyhole slit at centre front, from the collar down to mid-chest, faced", view: "front" },
      { text: "Horizontal seam just under the bust; the bodice above it is gathered into the seam", view: "front" },
      { text: "Body cropped to the natural waist", view: "front" },
      { text: "Wide self-fabric tie band sewn into the SIDE SEAMS at the waist: it wraps flat across the back and ties in a simple knot at the front, ends hanging to about mid-thigh. Not a bow. Keep the ends no longer than that (fabric)", view: "front" },
      { text: "FULLY CLOSED back: plain, no cut-out, no opening; the under-bust seam continues across the back; the band passes flat over it with no knot", view: "back" },
      { text: "Long sleeve: full, gathered into a buttoned cuff (the photos show ONE button per cuff; the founder's sample has several: founder to confirm before the first order). Short sleeve: lightly gathered at the shoulder head, falling loose, fine narrow hem, NO band, NO cuff, NO elastic" },
      { text: "No pockets, no buttons on the front" },
    ],
  },
  // Founder 2026-12-06 (planning/styling/design-knowledge.md §14).
  "zip-overshirt": {
    silhouette: "Relaxed linen overshirt, dropped shoulder, bloused body gathered at the hem, worn open",
    details: [
      { text: "Pointed shirt collar on a 3cm stand, soft (as the Oversized Shirt)", view: "front" },
      { text: "ONE separating fine metal zip (about 5mm teeth), hem to top of the collar stand: champagne on Ivory, gold on Burgundy, silver on Navy and White. No buttons", view: "front" },
      { text: "Light 3cm fusible strip under each zip tape; pre-wash the linen AND the zip tape (wash test at 30C before the first sale)", view: "front" },
      { text: "NO pockets by default (in-seam side pockets only if the customer asks)", view: "front" },
      { text: "Dropped shoulder about 5cm; full sleeve gathered by a 1cm elastic cuff", view: "front" },
      { text: "Roomy body gathered by a 2.5cm elastic at the very bottom edge; no drawstring, nothing hanging", view: "front" },
      { text: "Plain back in one piece with a straight shoulder yoke; NO zip or opening at the back", view: "back" },
      { text: "Unlined, front facings, flat-felled or neat finished seams", view: "front" },
    ],
  },
  "utility-shirt": {
    silhouette: "Utility shirt with flap chest pockets and a drawstring waist",
    details: [
      { text: "Pointed shirt collar on a stand" },
      { text: "Two chest pockets WITH FLAPS, topstitched", view: "front" },
      { text: "Full-length front placket with buttons", view: "front" },
      { text: "Drawstring cord through a channel at the waist, gathering front and back, tied at centre front" },
      { text: "Back yoke", view: "back" },
      { text: "Flap pocket on the upper sleeve" },
      { text: "Long sleeve: buttoned cuff. Short sleeve: turned-up cuff" },
    ],
  },
  "wide-leg-trousers": {
    silhouette: "High-waisted pant falling straight from the hip with no taper",
    details: [
      { text: "Zip fly, closed at the waistband with one button", view: "front" },
      { text: "High waistband sitting at the natural waist, with belt loops" },
      { text: "One front pleat each side, released below the waistband", view: "front" },
      // Founder 2026-12-06: "the relaxed trousers have front pockets" (visible
      // at the hip in the catalogue photo); this entry used to omit them.
      { text: "Front side pockets at the hip, both sides", view: "front" },
      { text: "Simple welt back pockets — no flaps, no buttons", view: "back" },
      { text: "No taper anywhere in the leg" },
      { text: "Plain hem, no cuff" },
    ],
  },
  "banded-trousers": {
    silhouette: "Tailored pant with a flat turned-up cuff at the hem",
    details: [
      { text: "Zip fly, closed at the waistband with one button", view: "front" },
      { text: "Flat turned-up cuff — never gathered, elasticated or tapered" },
      // Founder 2026-12-06: the Cuffed Trousers have front pockets too.
      { text: "Front side pockets at the hip, both sides", view: "front" },
      { text: "Simple welt back pockets — no flaps, no buttons", view: "back" },
      { text: "Leg falls straight to the cuff" },
    ],
  },
  "pleated-trousers": {
    silhouette: "Relaxed pant with front pleats falling from the waistband",
    details: [
      { text: "Zip fly, closed at the waistband with one button", view: "front" },
      { text: "Two deep front pleats each side, released from the waistband, pressed at the top only", view: "front" },
      // NO front pockets (founder 2026-12-06: the photos show none; front
      // pockets under two deep pleats would look odd). Welt back pockets only.
      { text: "Belt loops on the waistband" },
      { text: "Full at the hip, gently narrower towards the ankle" },
      { text: "Simple welt back pockets — no flaps, no buttons", view: "back" },
      { text: "Plain hem, no cuff" },
    ],
  },
  "cargo-trousers": {
    silhouette: "Wide-leg cargo pant with patch pockets on the outside of each leg",
    details: [
      { text: "Zip fly, closed at the waistband with one button", view: "front" },
      // Founder 2026-12-06: the Cargo Trousers have front pockets too.
      { text: "Front side pockets at the hip, both sides", view: "front" },
      { text: "Cargo pockets on the outer thigh, both legs: bellows patch pocket with a flap and one button" },
      { text: "BELT LOOPS: CONFIRM WITH THE CUSTOMER before cutting (the back photos show them; default is none, the drawstring replaces them)" },
      { text: "Cord drawstring through the front waistband, tied in a bow at centre front over the zip", view: "front" },
      { text: "Simple welt back pockets — no flaps, no buttons", view: "back" },
      { text: "Plain hem, no cuff" },
    ],
  },
};

// Construction note per customizer option, keyed by
// `${category}:${SilhouetteChangeType}:${value}` exactly as those are declared
// in parameterSliders.ts. The category has to be part of the key: Shirt and
// Pants both have a `closure:button` option and they are not the same thing —
// one is a placket, the other is a fly.
//
// Every option the customer can reach — and every premium option that is
// committed at its default without being customer-editable — has a line here,
// because a choice nobody prints is a choice the tailor cannot honour.
// scripts/test-construction.mjs fails if any option is missing one.
export const OPTION_CONSTRUCTION: Record<string, string> = {
  // Shirt — render tier
  "Shirt:sleeve_length:short": "Short sleeve, finishing above the elbow. Sleeve end as in this piece's construction (band, cuff or plain turned hem).",
  "Shirt:sleeve_length:long": "Long sleeve, finishing at the wrist bone. Sleeve end as in this piece's construction (cuff or plain turned hem).",
  "Shirt:garment_length:normal": "Standard body length, hem sitting at the high hip.",
  "Shirt:garment_length:longer": "Extended body length, hem sitting at the low hip.",
  // Zip Overshirt (paramSet "Overshirt", category Shirt), founder 2026-12-06.
  "Shirt:sleeve_length:three-quarter": "Three-quarter sleeve, full and puffed, gathered by a 1cm elastic cuff 5cm below the elbow.",
  "Shirt:garment_length:hip": "Short body: the elasticated hem sits at hip level (top of the hip bone).",
  "Shirt:garment_length:long": "Long body: the elasticated hem sits about 8cm BELOW the widest point of the hips, never on it.",
  // Shirt — premium tier (committed at its default, not customer-editable)
  "Shirt:pocket:0": "No pockets. Omit entirely — do not topstitch a pocket outline.",
  "Shirt:pocket:1": "One patch chest pocket, left side as worn.",
  "Shirt:pocket:2": "Two patch chest pockets, one each side, matched height.",
  "Shirt:closure:button": "Button closure through the full front placket, evenly spaced.",
  "Shirt:closure:zip": "Concealed zip closure in place of the button placket.",

  // Pants — render tier
  "Pants:leg_width:straight":
    "Straight leg. Constant width from knee to hem — no flare and no taper.",
  "Pants:leg_width:wide":
    "Wide leg. Widening from the hip through to the hem — no taper at the ankle.",
  "Pants:garment_length:cropped": "Cropped length, hem finishing above the ankle bone.",
  "Pants:garment_length:full": "Full length, hem finishing at the top of the foot.",
  // Pants — premium tier
  "Pants:waist_rise:normal": "Waistband sitting at the natural waist.",
  "Pants:waist_rise:high": "High-rise waistband sitting above the natural waist.",
  "Pants:closure:button": "Button fly.",
  "Pants:closure:zip": "Zip fly, closed at the waistband with one button.",
  "Pants:pocket:none": "No pockets. Omit entirely — do not topstitch a pocket outline.",
  "Pants:pocket:yes":
    "Side seam pockets, plus simple welt back pockets — no flaps, no buttons.",
  // Zip Skirt (SKIRT_PARAMS), founder 2026-12-09.
  "Skirt:garment_length:midi": "Midi: hem just below the knee (upper calf).",
  "Skirt:garment_length:maxi": "Maxi: hem just above the ankle bone.",
  "Skirt:fit:slim": "Slim: skims the hip, then narrows gradually to the hem (pencil).",
  "Skirt:fit:straight": "Straight: falls as a column from the hip, as wide at the hem as at the hip. Do NOT taper.",
};

export function constructionFor(slug: string): ConstructionNotes | null {
  return ITEM_CONSTRUCTION[slug] ?? null;
}

/** The construction line for one committed slider choice, if one is written. */
export function noteForOption(category: string, type: string, value: string): string | null {
  return OPTION_CONSTRUCTION[`${category}:${type}:${value}`] ?? null;
}
