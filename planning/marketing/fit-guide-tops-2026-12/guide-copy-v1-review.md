# Review: guide-copy-v1.md (fit guide by body shape, TOPS)

Marketing agent, 2026-12-14. Claim check against the code as it stands today.
Copy is not rewritten here (GPT's job). Paths are under `website/src/`.

**Scope change during the review (founder, via coordinator):** the whole
"find your shape" measuring rule goes (no tape, no 5 cm / 23 cm, no how-to-
measure steps). Each shape screen = one easy line saying what the shape is,
which tops, and why. So issue (2) of the brief is dropped and the Screen 1
threshold lines were not reviewed further.

## Required fixes

1. **Screen 1, lines 6-12: remove the measuring rule.**
   Founder's update. Remove "Use a tape measure and a mirror. This is a simple
   rule of thumb." and the five threshold bullets. Each shape screen then needs
   its one-line description, which v1 does not have. The stylist's neutral
   "You:" lines are the source: content-draft.md:65, 91, 117, 141, 169.
   (This is new copy for GPT, then a tone check: no shape better than another.)

2. **Screen 2 Pear, High-Neck Top, line 22: "The gathered shoulders balance your hips".**
   Overstated, and only half supported. The tailor spec gives a shoulder
   gather for the SHORT sleeve only, and calls it light: "Short sleeve: lightly
   gathered at the shoulder head"; the long sleeve is "full, gathered into a
   buttoned cuff" (data/construction.ts:165). The copy offers "Short or Long"
   on the same card. I put the two catalogue fronts side by side
   (shoulder crop): both show a small gather at the sleeve head, and it is
   slight in both. It is not the feature of this top.
   The gather that is written and clearly visible in both versions is under
   the bust: "the bodice above it is gathered into the seam"
   (data/construction.ts:161; site copy "a gathered seam under the bust",
   data/productDescriptions.ts:33).
   Smallest correction: base the "why" on the gathers under the bust (true for
   both sleeves), as Screen 4 line 58 already does. If the shoulder is kept,
   it must say "lightly gathered" and the card must say Sleeves: Short
   (the stylist's own advice, content-draft.md:73).

3. **Screen 5 Round, Wrap Shirt, line 73: "Length: Normal or Longer".**
   Confirmed. The stylist advised Longer only (content-draft.md:155), and the
   "why" on line 74 depends on it: on Normal the hem is only "slightly longer
   on one side"; the clear asymmetric hem "falling lower on one side, to the
   upper thigh" is the Longer length (data/construction.ts:132).
   Smallest correction: "Length: Longer."

4. **Screen 2 Pear, Tie-Waist Shirt, line 29: "Length: Longer" lost its tick.**
   The stylist paired it with the tick "More room at the hip"
   (content-draft.md:82), and the code records why that tick exists: "the
   longer length lands on the hip of a pear shape" (data/fitNotes.ts:122-123).
   Advising Longer to this shape without the tick sends her towards the one
   fit problem we already know about.
   Smallest correction: add the tick "More room at the hip" to this card
   (label is exact, data/fitNotes.ts:69, offered on every shirt :128).

5. **Screen 1, line 14: "For every shape: Tick ... or ...".**
   The three labels are exact and are offered on all five tops
   (data/fitNotes.ts:65, 69, 70, 128; the High-Neck Top is category Shirt,
   data/catalog.ts:468; shown under "You can also ask for",
   components/ProductDescription.tsx:52). But the line dropped the "when"
   from the draft (content-draft.md:57-59), so it now tells every woman to
   tick one. A tick she did not need is a looser garment than she wanted.
   Smallest correction: make it a possibility, not an instruction ("You can
   also tick ..."), or restore the three conditions. If the founder's simpler
   format drops this strip, fix 4 must still carry its own tick.

6. **Screen titles, lines 4, 18, 34, 50, 66, 79: em dashes.**
   "Screen 1 — Find Your Shape" etc. No em dash may leave the company. Fine
   if "Screen N —" is only a working label; it must not reach the designed
   screens.

## Verified true, no change needed

- **Names:** Oversized Shirt (data/catalog.ts:134), Peplum Blouse (:217),
  Wrap Shirt (:297), Tie-Waist Shirt (:417), High-Neck Top (:467). Zip
  Overshirt is rightly absent (hidden, :854).
- **Colours:** Ivory, White, Navy, Burgundy on the four shirts
  (data/catalog.ts:142-145, 225-228, 309-312, 425-428). High-Neck Top White
  only (:477).
- **Options:** Sleeves Short / Long, Length Normal / Longer
  (data/parameterSliders.ts:30-46). High-Neck Top sleeves only, no length
  (TOP_PARAMS, data/parameterSliders.ts:358-372). The copy gives it no length
  on all three screens. Correct.
- **High-Neck Top only on Pear, Hourglass, Rectangle:** respected.
- **Peplum Blouse:** puffed shoulders in both sleeve versions ("Puff sleeve
  gathered at the head", data/construction.ts:116), waistband (:113),
  gathered peplum (:114).
- **Tie-Waist Shirt:** two chest pockets with flaps (data/construction.ts:187),
  two is the standard (data/fitNotes.ts:144), drawstring at the waist
  (data/construction.ts:189). The tick "No chest pockets" is exact and exists
  only on this shirt (data/fitNotes.ts:170-174).
- **Wrap Shirt:** shaped waist (data/construction.ts:130), fronts crossing in
  a V (:127-128), soft gathered folds at the side waist (:129), asymmetric hem
  on both lengths (:132; data/productDescriptions.ts:31).
- **High-Neck Top:** tie band at the waist, tied at the front
  (data/construction.ts:162-163), gathers under the bust (:161).
- **Oversized Shirt:** straight cut, no waist shaping (data/construction.ts:86);
  collar and button front, so it can be worn open (:94-95).
- **"Any special request?"** is the exact label on the page
  (components/SizePicker.tsx:451), and the FAQ says we confirm the request
  before the piece is made (app/faq/page.tsx:155). Both special requests kept
  as the founder decided.
- **"Every top can be made to your own measurements":** Tailored is offered,
  and is the default, on every piece (components/SizePicker.tsx:135, :176).
- **Tone rules:** no price, no delivery promise, no linen claim, no "I", no
  hide / flaw / fix / slimming. Zip Overshirt not mentioned.

## Optional notes

- **Inverted triangle, Tie-Waist Shirt, line 87:** "No chest pockets" gives a
  plain chest, but the shirt also has a "Flap pocket on the upper sleeve"
  (data/construction.ts:191) and no tick removes it. "A simple upper half" is
  a little more than the tick delivers. I did not check the photo for the
  sleeve pocket.
- **Inverted triangle, Wrap Shirt, line 83:** the folds are at the waist
  (data/construction.ts:129); the detail at the hip is the hem (:132). The
  draft kept the two apart (content-draft.md:175-176).
- **Rectangle, Peplum, line 54:** "Puffed shoulders ... add soft shape around
  the waist" puts the shoulders at the waist. The draft said three places:
  shoulders, waistband, peplum (content-draft.md:123-124).
- **Pear, lines 22 and 26: "balance your hips"** (twice). It comes from the
  stylist draft, so not a claim error, but "balance" suggests something is out
  of balance, which sits close to the "no shape better than another" rule.
  Founder's call.
- **Hourglass colour tip, line 48:** "any of the four colours" on a screen
  where the High-Neck Top is White only. The card says so, so nobody is
  misled; it just reads oddly.
- **Rectangle sleeves:** the stylist advised Long on the Peplum Blouse and the
  High-Neck Top (content-draft.md:125, 129). v1 says "Short or Long". True,
  but the advice was lost.
- **Wrap Shirt, both special request and shaped waist:** no sample exists yet;
  the tailor confirms the waist shaping on the first one
  (data/construction.ts:121-122). The site already says "shaped waist"
  (data/catalog.ts:301), so the guide adds no new claim.
- **Special requests:** the cards say "Ask us for ...". The site wording is
  "Write it under 'Any special request?'" (app/faq/page.tsx:155). Saying
  where to write it would help her find the box.
- **Simple English:** "rule of thumb" is an idiom (it goes anyway with
  fix 1). "Wear the collar open for an open neckline" repeats "open".
- **Not for ads:** these lines speak to her body in the second person. Fine in
  a DM; do not reuse them in ad creative (Meta rejects it).
- **Not checked:** that someone answers the DM reply promised on line 96, and
  the two special requests with the tailor (founder confirmed them).

## v3 Why lines

Marketing agent, 2026-12-14. Only the 14 "Why" lines of guide-copy-v3.md, same
standard. Paths under `website/src/`. Not rewritten.

### Required fixes

1. **Line 49, Rectangle, High-Neck Top: "The full long sleeves bring extra
   detail to your shoulder line."** Wrong place. The long sleeve is "full,
   gathered into a buttoned cuff" (data/construction.ts:165), so the fullness
   and the detail are at the wrist; the stylist says the same ("The fullness
   sits at the wrist", content-draft.md:185). The shoulder crop of the long
   front shows only a slight gather at the sleeve head.
   Smallest correction: move the detail to the wrist / cuff, or cut the
   sentence.

2. **Line 65, Round, Wrap Shirt: "the longer asymmetric hem falls to one
   side."** The hem does not fall to a side; it is "falling lower on one
   side, to the upper thigh" (data/construction.ts:132).
   Smallest correction: "falls lower on one side".

3. **Line 61, Round, Oversized Shirt: "they give your fuller middle a smooth,
   easy line."** Tone. The product facts are true (straight cut,
   data/construction.ts:86; button front, :94), but "smooth" said of "your
   fuller middle" reads as covering it, which is the hide / slimming register
   the founder ruled out. No other shape has a body part named inside a Why
   line this way.
   Smallest correction: drop "your fuller middle" so the line describes the
   shirt ("a smooth, easy line").

4. **Line 33, Hourglass, Peplum Blouse: "a lovely outline".** Tone. It is the
   only compliment given to a body in the 14 lines, and it goes to the
   hourglass. That breaks "no shape better than another".
   Smallest correction: remove "lovely".

### Checked and true (10 lines, no change)

- Line 13: gathers under the bust (data/construction.ts:161), front tie at
  the waist (:162-163).
- Line 17: puff sleeve (:116), waistband (:113), gathered peplum (:114).
- Line 21: chest pockets (:187), drawstring (:189), tick "More room at the
  hip" (data/fitNotes.ts:69).
- Line 29: waist shaped all round (:130), crossing fronts (:127-128), Normal
  covers the hip (:132).
- Line 37: same facts as line 13; band at the natural waist (:162).
- Line 45: as line 17; the long sleeve is the stylist's advice
  (content-draft.md:125).
- Line 53: drawstring "gathering front and back" (:189), chest pockets (:187).
- Line 73: V front, soft folds at the side waist (:129), longer hem to the
  upper thigh (:132).
- Line 77: "No chest pockets" (data/fitNotes.ts:174) = pockets omitted
  entirely (data/construction.ts:269). "The front stays simple around your
  bust" is accurate; the sleeve pocket is no longer contradicted.
- Line 81: gathered peplum (:114); "less puff" rests on the special request
  the founder confirmed.

One thing I could not verify: lines 17 and 81 place the peplum "over" /
"around your hips". The code only gives the general shirt rule for Normal
("hem sitting at the high hip", data/construction.ts:262), and the stylist did
not know where the peplum ends either (content-draft.md:249-251).
