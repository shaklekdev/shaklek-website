# Review: guide-copy-v1.md (fit guide by body shape, PANTS)

Marketing agent, 2026-12-16. Claim check against the code as it stands today
and the 13 White front photos the cards use (two contact sheets plus four
detail crops, looked at once). Copy is not rewritten here (GPT's job). Code
paths are under `website/src/`, photos under `website/public`.

**Verdict: NOT A PASS. 3 must-fix.** Everything else is true of the product.

## Must-fix

1. **Line 61, Round, Relaxed Trousers: "The plain front keeps the look smooth."**
   False. The tick "No front pockets" removes the pockets, but the Relaxed
   Trousers keep a pleat on each side: "One front pleat each side, released
   below the waistband" (data/construction.ts:200), and the site says "A pleat
   on each side shapes the front" (data/productDescriptions.ts:25). The pleat
   is visible in the card's own photo
   (`/catalog/wide-leg-trousers/wide-leg-trousers-white-combo-wide-full-front-v2.jpg`,
   crop of the waist). The same guide uses "plain" to mean "no pleats" three
   lines lower (line 65, Cuffed), so here it reads as a promise of no pleats.
   The stylist wrote "a smoother front" (content-draft.md:134), not "plain".
   Smallest correction: say what the tick gives (no front pockets, a smoother
   front), not "plain front".

2. **Line 77, Inverted triangle, Cargo Trousers: "The outer thigh pockets add
   detail around your hips."** Wrong place. The cargo pockets are "on the
   outer thigh, both legs" (data/construction.ts:239), "on the outer thighs"
   on the site (data/productDescriptions.ts:37). In the card's photo
   (`/catalog/cargo-trousers/cargo-trousers-white-combo-wide-full-front.jpg`)
   the top of each pocket sits at her fingertips, mid thigh, and the pocket
   runs down towards the knee. Nothing sits at the hip. The sentence also
   contradicts itself (thigh, then hips).
   Smallest correction: keep the detail on the thigh / leg, as lines 49 and 69
   already do.

3. **All 15 "Choose:" lines (12, 16, 20, 28, 32, 36, 44, 48, 52, 60, 64, 68,
   76, 80, 84): the option names are not the ones on the page.**
   The copy says "Leg Wide" and "Length Full". The page says "Leg width"
   (data/parameterSliders.ts:78) with Straight / Wide (:82-83), and "Length"
   (:89) with Cropped / "Full length" (:93-94); the product page lists them as
   "Leg width: ..." (components/ProductDescription.tsx:44). The approved tops
   guide uses the exact names (Sleeves, Length, Normal, Longer:
   data/parameterSliders.ts:30-46), and the stylist draft gave them exactly
   (content-draft.md:26, :50).
   Smallest correction: "Leg width Wide / Straight" and "Length Full length"
   on every card. "Length Cropped" is already exact.

## Verified true, no change needed

- **Names and availability:** Relaxed Trousers (data/catalog.ts:174-175),
  Cuffed Trousers (:257-258), Pleated Trousers (:338-339), Cargo Trousers
  (:377-378). None hidden: `HIDDEN_SLUGS` holds only "zip-overshirt" (:854).
  All 13 White photos exist and show the combo named on the card.
- **Ticks, exact labels, each offered on the trouser named:**
  "More room at the hip" on Relaxed (data/fitNotes.ts:80, offered :134);
  "No front pockets" on Cuffed and Relaxed (:151, :166, :162); "Higher waist"
  on Cuffed (:159, :166). No card uses "No front pockets" on the Pleated
  (not offered there, :168). No card uses "A closer waist", "More room at the
  waist" or a length tick (not offered, :129-134). The ticks show in every
  size mode (components/SizePicker.tsx:476-478).
- **Relaxed:** high waistband at the natural waist (data/construction.ts:199;
  site "high-waisted", data/productDescriptions.ts:25); no taper (:205);
  photos agree (lines 13, 29, 53, 61 first sentence).
- **Cuffed:** tailored (:210; data/catalog.ts descriptor "Tailored, cuffed
  hem"); leg straight to a flat turned-up cuff (:213, :217); no pleat in the
  spec and none in the photo (crop of
  `/catalog/banded-trousers/banded-trousers-white-front-v2-nf.jpg`), so
  "plain front" (line 17, with the tick) and "plain, with no pleats" (line 65)
  hold. Line 33: the "higher waistband" comes from the tick on that card.
- **Pleated:** two deep pleats each side (:224); "Full at the hip, gently
  narrower towards the ankle" (:228); site: "a wide balloon shape, both
  narrowing towards the ankle ... roomy hips" (data/productDescriptions.ts:35).
  Line 45 "The leg narrows gently toward the hem" on Wide + Full length is
  true and clearly visible in
  `/catalog/pleated-trousers/pleated-trousers-white-combo-wide-full-front.jpg`.
  Line 81 "a rounded shape" matches the wide:cropped photo. Waistband at the
  waist with belt loops (:227), lines 21 and 37.
- **Cargo:** cord drawstring tied at centre front (:241); cargo pockets on the
  outer thigh (:239). Lines 49 and 69 are true and match both photos.
- **Cropped:** no line promises where the cropped hem ends (lines 37, 53, 65,
  81, 85 say only "cropped"). Rule respected.
- **"Every pair can be made to your own measurements" (line 5):** Tailored is
  offered and is the default on every piece (components/SizePicker.tsx:162,
  :176), "We take your true measurements, free" (data/included.ts:136;
  app/faq/page.tsx:66). Same basis as the approved tops line.
- **Rules:** five shapes and their one-line descriptions are word for word the
  approved tops copy; no price, no delivery, no linen claim, no colour tip, no
  belt / shoes mentioned, no em dash, "we" in the closing line, no hide / flaw
  / slimming wording, no shape praised over another.

## Optional notes (not copy errors)

- **Line 85, "A deep cuff".** True of the photo
  (`/catalog/banded-trousers/banded-trousers-white-combo-wide-cropped-front-nf.jpg`,
  hem crop: the cuff is clearly deep). But no depth is written anywhere for
  the tailor: the spec says only "Flat turned-up cuff"
  (data/construction.ts:213; planning/tailor-specs/banded-trousers/base.config.json:8).
  If "deep" stays, the depth should be on the tailor sheet. The stylist used
  "deep" only here (content-draft.md:167).
- **Line 65, Round, Cuffed, no tick.** "Plain, with no pleats" is true, but
  the Cuffed Trousers have front side pockets by default
  (data/construction.ts:215). They do not show in the White photo.
- **Pleated, Wide leg: the tailor's notes disagree with each other.** The
  piece says "gently narrower towards the ankle" (data/construction.ts:228);
  the general Wide leg line printed for every trouser says "Widening from the
  hip through to the hem, no taper at the ankle" (:278-279). The copy follows
  the piece and the photo, which is right. The tailor sheet is the risk, not
  the guide.
- **Cuffed photos hide the waist.** All four Cuffed fronts are worn under the
  Peplum Blouse, so the card that says "The higher waistband marks your
  waist" (line 33) shows no waistband.
- **Relaxed, Wide + Cropped (line 53).** The photo shows a hem at mid calf;
  the tailor line says "above the ankle bone" (data/construction.ts:280). The
  copy is safe ("cropped" only); the photo on the card still shows a position.
  Founder's open point 5.
- **Still waiting for the founder (content-draft.md:227-256):** the copy
  already carries point 2 (Pear + Pleated), point 3 (Round + Cargo), point 6
  (the measurements line) and point 7 (the "Higher waist" tick, amount unknown).
- **data/catalog.ts:188** still says wide:full is "identical to colorImages".
  The photos differ (base = straight leg). Comment only, no customer effect.
- **Not for ads:** these lines speak to her body in the second person. Fine in
  a DM; do not reuse them in ad creative.
- **Not checked:** that someone answers the DM reply promised on line 87.
