# Self-measuring online: pain points, what MTM brands ask, gaps vs Shaklek (2026-12-06)

Research notes for the fitting tool. DATA = a study or survey with numbers. ANECDOTE = blog, review or brand page.

## 1. Top pain points

DATA
- Fit/size is the main reason clothes are returned: 53% of apparel retailers' returns (Coresight, 12 months to Mar 2023) https://coresight.com/research/the-true-cost-of-apparel-returns-alarming-return-rates-require-loss-minimization-solutions ; 58% of shoppers who return clothing say sizing (Akeneo via Oberlo) https://www.oberlo.com/statistics/top-return-reasons ; 39% "poor fit" (YouGov US) https://yougov.com/en-us/articles/53346-free-fast-and-convenient-how-us-shoppers-want-retail-returns
- Self-measured waist and hip are fairly accurate: ICC 0.97 for waist and 0.96 for hip against a technician (2016) https://pmc.ncbi.nlm.nih.gov/articles/PMC4855335/ . People measure themselves about 1 cm small on waist and hip (Malaysia, 2013) https://link.springer.com/content/pdf/10.1186/1475-2891-12-135.pdf . Self-measured bust correlates r=0.94 (French E3N) https://pmc.ncbi.nlm.nih.gov/articles/PMC2020514 . **The core circumferences are not the main risk. Points that need a landmark are:** shoulder, sleeve, length and inseam. These studies do not cover them, and the brand guides below all flag them.
- Video instruction improves self-measured waist accuracy (same 2016 study).
- Bust is harder to measure as breast size increases (bra-fit literature, via search summary).
- Self-measurement adjusted for fit preference predicts size better than raw self-measurement alone, but still worse than an expert (DTIC thesis) https://apps.dtic.mil/sti/pdfs/ADA373267.pdf
- 70% of women were dissatisfied with ready-to-wear fit; length was the top complaint, for trousers, dresses and sleeves (Arizona, 1996, older women; dated) https://cales.arizona.edu/pubs/general/resrpt1996/retool_size.html

ANECDOTE
- People without sewing experience measure too tight, too loose or in the wrong place, and some need a helper https://annals-csis.org/Volume_36/drp/pdf/6427.pdf
- Abaya guide (Sep 2026), common mistakes: tape too high on the chest (under the arms instead of the fullest point), tape pulled tight, shoulder measured AROUND instead of point to point, and rushing. A helper is needed for shoulder, sleeve and length. https://eastessence.com/blogs/abaya/how-to-measure-yourself-for-a-custom-abaya
- Body vs garment confusion: CAS Abaya (Dubai) asks for GARMENT measurements, while most brands ask for BODY measurements. Customers have to work out which one is meant. https://casbasics.com/ar-sa/pages/faqs
- BuzzFeed test (2017, dated): eShakti asked 18 measurements and Sumissura 17 plus weight. Each brand defined shoulder differently, Sumissura returned an "out of range" error, and the author re-measured repeatedly. Failures were in the crotch, the arms (could not raise them), hips, thighs and seat, i.e. the points the four basic fields do not cover. https://www.buzzfeed.com/kristinchirico/i-got-clothes-made-for-my-body-from-three-different-stores
- Trouser hem placement is unclear to customers ("between ankle bone and floor, depends on the shoe") https://lovecrafts.com/en-gb/c/article/how-to-take-a-measurement
- Heels change abaya length by 1-2 inches (search summary of abaya sellers).

## 2. What MTM brands ask

| Brand | Asks |
|---|---|
| eShakti (custom) | bust, waist, hip + shoulder, upper arm, under bust, height. HPS (high point shoulder) for length and waist placement https://youlookfab.com/welookfab/topic/eshakti-sizing-info |
| Son de Flor (linen, closest to us) | shoulders, chest, waist, sleeve length, **bicep**, back length, item length only if changed https://sondeflor.com/pages/how-to-measure |
| Sumissura | "let our algorithm do it" (estimator) OR measure at home, plus a fit guarantee https://sumissura.com/en-us/women/shirts-tops |
| Proper Cloth Smart Sizes (men) | no tape: usual size, height, weight, build (midsection, chest/shoulder, seat/leg), fit preference, tuck. Free remake within 60 days. No independent accuracy data; reviews say "close but not precise" https://propercloth.com/smart-sizes |
| Rita Phil | 4 measurements incl. height + front and side photos (BuzzFeed) |
| Custom abaya, UAE | bust, waist, hips, shoulder point to point, sleeve length, abaya length (shoulder to hem, with your shoes) |
| Joe Bananas (shirts) | "measure your favourite shirt laid flat, not your body" https://joebananas.com.au/pages/made-to-measure-guide-shirts |

Pattern: every brand beyond the basic four adds **shoulder + arm (length and/or bicep) + a length point**. Upper arm is asked by eShakti and Son de Flor. Estimators (Sumissura, Proper Cloth) replace the tape with usual size + height + build, and always come with a remake guarantee.

## 3. UX features that reduce errors (seen in the wild)
1. An illustration or short video per field showing where the tape goes (Son de Flor video; video training measurably helps).
2. A "measure a garment you love" option, for length and inseam above all (Joe Bananas, CAS, abaya length).
3. Range and plausibility checks. Sumissura blocks out-of-range values. Better: check combinations (e.g. hip far below waist, or bust and upper arm inconsistent) and ask "please re-check" rather than block.
4. Fit preference (relaxed / regular) instead of asking her to add ease herself.
5. An estimator (usual size + height + build) as the zero-tape path, with a remake guarantee (Sumissura, Proper Cloth).
6. Save measurements to an account so they are not re-entered.
7. One-line tips: over light clothing, tape snug not tight, stand naturally, helper for shoulder/sleeve/length.

## 4. Upper arm, shoulder, sleeve, inseam, thigh
- Upper arm: no formal women's survey found. Evidence is that ASTM D6960 plus-size tables carry upper-arm girth rising from 31.8 to 46 cm across 14W-32W, so ~14 cm of spread that bust grading does not predict well. Two MTM brands ask for it. Repeated customer complaints exist (QVC "upper arms too narrow" https://community.qvc.com/t5/Fashion/Upper-arms-in-garments-too-narrow/m-p/5712951 ; Wooland "looser sleeves" feature requests https://wooland.featureupvote.com/suggestions/366219/comment/518308 ). **Anecdote + standard tables, not a survey. It is still worth adding: it costs one field and the team member's observation matches it.**
- Shoulder: called "the single most consequential" jacket measurement, and each brand defines it differently. Point to point across the back.
- Sleeve length and trouser length: the top length complaints (1996 data). Self-measuring them needs a helper.
- Thigh / seat / crotch: the trouser failures in the BuzzFeed test. For relaxed linen trousers, hip + fit preference usually covers it; thigh only matters for fitted styles.

## 5. Shaklek today (checked in code 2026-12-06)
- Order-time form (`src/lib/measurements.ts` FIELD_LABELS): bust, waist, hip, height + note.
- Post-payment photo tool (`/measure/[id]`, `OnlineFitting.tsx`) already ESTIMATES shoulders, arm length, waist-to-floor and inside leg, all editable. Upper arm is being added there (uncommitted change by another session). Fitted pieces get a bra-size step that gives underbust.
- So the gaps are mainly on the manual-tape path and in guidance, not in the photo path.

## 6. Gaps, priority order
1. **Shoulder (point to point)**: needed for every top, dress and abaya, and the most-defined-differently field. Missing on the manual path.
2. **Upper arm**: being added. Make sure it lands in BOTH paths and reaches the tailor's string.
3. **Arm length**: for long-sleeve pieces only. Missing on the manual path.
4. **Length point for trousers and abaya**: inside leg (trousers) or nape/shoulder-to-floor (abaya), plus "with flats or heels?". Height alone does not set the hem.
5. **Where-to-put-the-tape guidance**: one small drawing per field. No text paragraph.
6. **A plausibility check across fields** ("re-check your waist?"), not just per-field min/max.
7. **"Measure a garment you love"** as the alternative for lengths.
8. **Fit preference** (relaxed / regular): only if the tailor does not already apply a fixed ease per style.
Not needed: weight (a poor proxy, and customers resist it), thigh/seat for relaxed linen, cm/inch toggle (UAE uses cm, though a hint "in cm" helps).

## 7. Recommended minimal fields per garment
- Shirt / blouse: bust, waist, hip, height, shoulder, upper arm, + arm length if long sleeve.
- Trousers: waist, hip, height, inside leg (or "trousers you love: inside leg").
- Dress: bust, waist, hip, height, shoulder, upper arm (if sleeved), + arm length if long sleeve. Underbust via bra step if fitted.
- Abaya: bust, hip, height, shoulder, upper arm, arm length, + "flats or heels". Waist is optional (loose cut).
Ask only the fields the chosen garment(s) need. A shared core of bust/waist/hip/height is asked once and saved to the account.
