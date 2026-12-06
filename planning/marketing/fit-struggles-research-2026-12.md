# Fit struggles in ready-to-wear, and which 3 "Make it your way" bubbles to offer (2026-12-06)

Question: what do women most struggle with in ready-to-wear fit, garment by
garment, and which three tailor adjustments (no pattern redraft) should each
product page offer? Current bubbles live in `website/src/data/fitNotes.ts`.

**Evidence labels.** DATA = survey or study with a sample. ANECDOTE = forum
post, review or retailer/tailor claim. Reddit could not be fetched (blocked to
automated access, same as on 2026-11-29), so forum evidence is Mumsnet and
retailer reviews. Peer-reviewed full texts were mostly paywalled; only what the
abstracts or snippets state is used. **Almost no UAE-specific data exists** on
fit complaints; the Gulf evidence is size guides and tailor price lists.

## The one idea that changes the answer

Shaklek is **made to measure**. Most ready-to-wear complaints come from grading
(the waist gap is a waist and a hip from two different sizes; too-long legs are
an inseam from the wrong height). Her measurements already remove those. So a
bubble earns its place only if it captures **a preference the tape measure does
not**: how long she wants it **with her shoes**, how much **ease** she wants over
the part she is self-conscious about, and **coverage when she moves** (arms
raised, sitting, climbing stairs). That test is applied below.

## 1. Top struggles, with evidence

### Across all garments
- DATA: 73% of 1,813 UK shoppers returned at least one item in the past year
  because it did not fit; returns split evenly between "too small / short"
  (29%) and "too big / long" (28%); **74% would have kept it if it could be
  altered free**. Hardest to buy online: trousers & leggings 43%, jeans 47%,
  dresses 23%, tops 14%. Popsy Fit Fix Report, June 2026:
  https://www.popsyclothing.co.uk/blogs/news/popsy-fit-fix-report-2026-online-clothing-sizing-uk
- DATA: Straits Times survey of 105 women (Singapore, Sept 2025): top online
  fit problems **pant legs too long 43%**, **tops too tight at the bust 39%**;
  81.9% do not wear the same size across brands; 58.1% do not know their bust,
  waist and hip measurements. Via
  https://www.magzter.com/ja/stories/newspaper/The-Straits-Times/DECODING-WOMENS-CLOTHING-SIZES
  (closest proxy to our Asian-expat customers; full article not opened).
- DATA (in our VoC file): 80% of women have fit problems in 2+ body areas;
  ~65% alter ready-to-wear; half cannot find trousers that fit both waist and
  hips (Trunk Club, 2,000 US women, 2017). See
  `voice-of-customer-2026-11-29.md`, "Sourced numbers".
- DATA (older): women most dissatisfied at abdomen, bust and calf; for petites
  most fit problems are **length**. Summarised at
  https://www.researchgate.net/publication/260411414_Ethnicity_body_shape_differences_and_female_consumers'_apparel_fit_problems
- ANECDOTE (tailor trade): hemming, shortening sleeves and taking in the waist
  are the most common alterations; resizing then hemming lead market reports.
  https://sudsies.com/most-popular-alterations-mens-womens-clothing/ ,
  https://m.startribune.com/have-clothes-that-need-altering/126713798/
  No order-level percentage exists publicly.

### Shirts and tops
1. **Bust: tight, pulling, gaping between buttons.** DATA 39% tight at bust
   (Straits Times). ANECDOTE: sizing up for the bust leaves shoulders and waist
   too big; a button placed off the bust apex makes it gape; fixes are an extra
   button or hidden snap. https://www.brit.co/how-to-wear-a-button-down-shirt-with-big-boobs/ ,
   https://corporette.com/busty-blouses/ (the "42% button gaping" figure seen
   on a blog has no source: not used).
2. **Sleeve length, both directions.** Tall / long arms: "Sleeves never reach my
   wrists", "2 inches too short" (Mumsnet, in our VoC). Petite: sleeves too
   long is the most-cited petite complaint (blogs, ANECDOTE).
3. **Body length vs the bust** ("bust fits, length doesn't"; VoC) and, for
   pear shapes, a hem that pulls across the hip (style guides, ANECDOTE).
4. **Wrap tops gape open at the cross-over** (common review theme, ANECDOTE).

### Trousers
1. **Length.** DATA 43% too long (Straits Times, Asian women); DATA 84% of tall
   people say jeans are always too short (Long Tall Sally, vendor survey,
   https://www.longtallsally.com/tall-style-challenges). Length also changes
   with footwear, which no measurement captures.
2. **Waist vs hip (pear shape).** DATA ~50% (Trunk Club). Fit the hips and the
   waist gaps; fit the waist and hips and thighs squeeze. ANECDOTE consensus:
   https://www.stitchfix.com/women/blog/?p=16406 ,
   https://blog.petitedressing.com/pear-pants/
3. **Rise / crotch depth.** ANECDOTE: linen wide-leg reviews, "crotch a bit
   short", "rise still too low", "a drafting error in the rise balance"
   (J.Crew AY501, BH695, CS247 review pages). This is a **pattern** issue, not
   an alteration.

### Abayas
1. **Length.** Gulf abayas are sized by length (52-58 = inches), i.e. by
   height; size guides warn that two women of the same height want different
   lengths and that heels change the hem.
   https://www.mybatua.com/a/s/blogs/news/abaya-size-guide ,
   https://eastessence.com/blogs/abaya/how-to-choose-abaya-size-online .
   Trailing on stairs is a lived complaint (ANECDOTE,
   https://destinationksa.com/?p=8055). Shorten Hem is the base UAE tailor job,
   AED 30-80 (https://uaeserviceguide.com/?p=4081).
2. **Sleeves: too short for long arms, tight on fuller arms, wide sleeves fall
   back and show the arm.** ANECDOTE: retailers add buttons/elastic at the cuff
   "to prevent them from riding up"; religious guidance favours a narrow cuff
   or a layer underneath (https://islamqa.info/en/answers/106600). Size-anxiety
   under abaya videos: "which size should I choose? I'm skinny and 179cm tall"
   (VoC).
3. Room is rarely the complaint on open/oversized abayas; it is on closed ones
   (tight arms, hip on a buttoned front).

### Dresses
1. **Bust.** Same 39% as tops; on bias/slip dresses reviews conflict (too big
   for some, "wrong for a C+ cup" for others). ANECDOTE, J.Crew/Everlane slip
   dress reviews.
2. **Hips on fitted cuts.** "Seams poked out" on wider hips, bias cuts "don't
   flatter" pear shapes (ANECDOTE, same reviews). Our Slip Dress is "fitted
   straight through the hip" in **non-stretch linen** (catalog.ts comment).
3. **Length** for height and shoes (midi lands on the wrong part of the calf).

## 2. Recommended 3 bubbles per garment type

Wording is the adjustment she wants, never a defect, matching `fitNotes.ts`.

### Shirts / tops: Sleeves a little longer · More room in the chest · More room at the hip
- Keep **Sleeves a little longer**: coverage when she reaches or drives is
  what a resting arm measurement misses, and it is the strongest VoC line.
- Keep **More room in the chest**: the #1 data point for tops (39%).
- Add **More room at the hip**: our customer is pear-shaped and the "longer"
  length lands on the hip; letting the side seams out below the waist is a
  cutting adjustment.
- Drop **Sleeves a little shorter**: her arm measurement already sets this;
  wanting shorter is mostly the short-sleeve choice. Weakest of the four.
- Per-piece exceptions worth considering: Peplum Blouse already flares over the
  hip (keep "Sleeves a little shorter" there instead); Wrap Top: "A more closed
  wrap" (hidden snap at the cross-over) answers the wrap's own complaint better
  than hip room. Tie-Waist Shirt: a hidden snap between the bust buttons is a
  real candidate if chest room proves not enough.

### Trousers: Shorter in the leg · Longer in the leg · More room at the hip and thigh
- Keep both lengths: length is the #1 trouser complaint in both directions,
  and the right hem depends on **flats or heels**, which no measurement knows.
  Optional wording to make that explicit: "Shorter, for flats" / "Longer, for
  heels".
- Widen **More room at the hip** to **"…at the hip and thigh"**: the pear
  complaint is hips *and* thighs, linen does not stretch, and she sits.
- Do not offer "A closer waist": the waist gap is a ready-to-wear grading
  problem that her own waist and hip measurements already solve.
- ⚠️ **Rise ("a higher waist", "more room in the seat") needs a pattern change**
  (crotch depth/curve). Not a bubble. If it keeps coming up, it belongs in the
  measurement form (a rise or front-waist-to-crotch measure), not here.

### Abayas: A little longer · A little shorter · Sleeves a little longer
- Keep **A little longer** and add **A little shorter**: length is how the Gulf
  sizes abayas; shorter serves petites, flats and stairs, and the current set
  only lets her go one way.
- Keep **Sleeves a little longer**: covered wrists when the arm moves.
- Drop **A little more room**: on the Open Abaya it adds nothing (open, already
  loose, chest and hip measured). Exception: on the **Buttoned Abaya** it may
  still earn its place over "shorter"; decide per piece.
- Sleeve falling back on wide sleeves is a design question (sleeve width is
  already a configurator choice), not a bubble.

### Dresses: A shorter length · A longer length · More room in the chest (Buttoned) / More room at the hip (Slip)
- Keep both lengths: midi lands at a different point on every height, and the
  maxi depends on shoes.
- **Buttoned Dress: keep More room in the chest** (buttoned bodice gapes or
  pulls at the bust; the skirt flares, so the hip is not the problem).
- **Slip Dress: swap to More room at the hip**: it is fitted straight through
  the hip in non-stretch linen, which is exactly where pear-shaped reviews say
  slip dresses fail. Side-seam ease below the waist, no redraft.
- ⚠️ A higher neckline or a smaller armhole (for women who cover) **is a pattern
  change** (facings, armhole curve). Not a bubble.

## Needs a pattern change, not a tailor adjustment
- Trouser rise / crotch depth / seat room.
- Raising a neckline or closing an armhole on the dresses.
- Shoulder width / dropped shoulder on the shirts (petite complaint "shoulders
  too wide" is not fixable by a bubble).
- "A closer fit overall" (already dropped 2026-11-20, rightly).

## Gaps
- No UAE-specific survey on fit complaints found; worth asking our own
  customers (post-delivery fit question already exists in `fit_feedback`) and
  counting which bubbles are actually picked before changing them again.
- Peer-reviewed alteration-frequency studies (Ellett thesis, core.ac.uk
  345090241; Jones & Giddings 2010 on tall women) were not readable here.
