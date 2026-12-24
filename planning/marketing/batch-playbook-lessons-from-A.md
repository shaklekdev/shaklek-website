# How we build a batch: lessons from Batch A (2026-11-30 → 12-02)

Batch A (fit, Cuffed Trousers) took ~3 days and ~40 rounds. Most rounds fixed the
same few mistakes. Follow this file from the start for C, B and D.
Final Batch A: `december-2026-batch-A-6-creatives.md`, founder script:
`december-2026-ad-A-founder-script.md`, filming guide:
`december-2026-batch-A-filming-guide.md`, statics:
`brand-assets/ads-2026-12/batch-A-statics/` (local, gitignored).

## 0. Decisions already taken (do not re-ask)

- **Batch rules since 2026-12-24 (founder): see meta-ads-playbook-2026-11.md
  Hard rules 17-19.** One batch = one reason x one persona x video OR static;
  at least 6 creatives; a video variation changes hook + outfit + background.
  Where a line below says "3 creatives" or mixes video and static, rules 17-19 win.
- Test = batches A (fit) + C (polyester), 3 creatives each in the cold ad set,
  ~AED 770 for the test week, ABO, equal budget, both launched the SAME day.
  B (heat) and D (customisation) = second wave. (Founder, 2026-12-02.)
- Per batch: 1 long founder video (~45-60 s, Legend-London style), 1 short cut
  (15-20 s), 1 comparison static "Ready-made brands vs Shaklek" style; the
  product static ("Made only for you") goes to RETARGETING.
- Product shown = the one she wears in the video and the one the ad links to.
- Persona on any image: a woman with WIDE HIPS and a defined waist (pear shape),
  she is the founder's own case. Never a slim model: "everything fits her".
- The "other brands vs us" comparison format is validated by the founder (very
  common on Instagram/Amazon). Do not let an auditor remove it.
- Prices are not on the comparison static; the product static carries the price.

## 1. Who writes what

- ALL copy (scripts, hooks, on-image text, captions) is written by GPT via
  Codex (`codex exec --skip-git-repo-check -s read-only -o out.md - < prompt.md`).
  Claude relays the founder's words verbatim and shows GPT's output unedited.
- Claude only flags truth/policy problems as a short note, never rewrites.
- When the founder writes a line herself, it is LOCKED: GPT polishes lightly
  and keeps her words.

## 2. The order that works (do it in this order)

1. **Her real story first.** Ask 3 questions: the moment, the feeling, what
   changed. Batch A only came alive when she gave "Trousers fit my hips but
   never my waist" and "I never found trousers that were my fit, my style, and a
   fair price. So I made them."
2. **Script structure** (founder video): hook (her line) → the problem shown on
   her body in the wrong piece → the real cost ("I paid the tailor again… waited
   again. Why pay twice?") → her WHY → the TRANSITION on "So I made them"
   (same framing, same gesture, now in Shaklek) → how it works (configurator as
   picture-in-picture + "measurements online or at your house") → "Ready in
   about 10 working days." → payoff SHOWN (runway walk, hands never touch the
   waistband) "You put them on. You already know they fit." → "Made for you.
   Only you." → comment CTA.
3. **Blind audit** by a fresh GPT run against `breakthrough-advertising.md`
   (storytelling + trust sections) and the competitor/VOC files. Stop at ~7/10:
   the rest is decided by test data.
4. **Variants** (short video, statics) are aligned to the APPROVED main video
   afterwards, never before.
5. **Filming guide**: short, only what changes the result on screen.

## 3. Mistakes we made (each cost a round)

- **GPT silently drops the founder's lines** when it "improves" or shortens.
  After EVERY GPT pass, grep that every locked line is still there
  ("online or at your house" vanished once and the measuring shot made no sense).
- **Chronology**: never show her wearing Shaklek and later "receiving the parcel".
  The reveal happens once; after it she only moves forward.
- **Point of view**: "I" for her story until the turn, "you" after it; the brand
  line once at the end. Never jump "not made for me" → "made for you" mid-story.
- **No bridge = no story**: every beat needs a link line (problem → why → product).
- **Spoken length**: max ~2.5 words/second. Lengthening the video is fine;
  cutting her words is not.
- **Simple English (A2-B1)**: 90% of Dubai is non-native. No idioms, no
  native-English jokes ("the meeting could have been an email" failed).
- **No "Trust me"** from a stranger as a hook.
- **"Social proof"** for us = the experience every woman shares (her observation)
  + a sourced study on screen. No borrowed quotes, no fake reviews.
- **Don't cite every condition** in the ad ("10 working days after your
  fitting"): the site holds the detail; "Ready in about 10 working days" is enough.
- **"At your house"**: home fitting is Dubai only; check targeting (Abu Dhabi).
- **Headings in HTML previews**: render `####` too, or she sees "only one creative".

## 4. Statics: what she wants

- One idea in one second; text in our house style (Avenir caps), real hierarchy:
  title > promise lines > small price/product line.
- Comparison static: title split over each column ("READY-MADE BRANDS" | "VS" |
  "SHAKLEK"), labels "NOT MADE FOR YOU" | "MADE FOR YOU" (bold), arguments in a
  lighter weight, ✕ grey / ✓ navy, each ✓ answers its own ✕, no duplicates, her
  topics (tailor cost, tailor trips, one design for all, waist gap / wrong length,
  often synthetic), FIT GUARANTEE first. No logo or price floating at the bottom.
- Product static: show the CHOICE visually (the 4 real configurator photos +
  colour swatches); the most fashionable piece (Cuffed, not Relaxed); "MADE ONLY
  FOR YOU." + "MADE TO YOUR TRUE MEASUREMENTS / CUSTOMISED WITH YOUR FAVOURITE
  DETAILS" bigger than the "CUFFED TROUSERS · 100% LINEN · AED 619" line.
- Both formats: 4:5 feed and 9:16 stories (keep text out of the top ~260 px and
  bottom ~340 px of a 1080×1920).

## 5. Image generation: what we learned (~$0.68 spent on one static)

- Ask first if a REAL photo exists or can be shot: for proof images (before/after)
  the real photo of the founder (the persona) beats any generation.
- Before each paid call: state the price, get an explicit go.
- Editing a catalogue photo keeps its shape and pose: it cannot rotate the figure
  to 45° (failed 3×). A fresh generation from a GARMENT reference can.
- A reference image that contains a body gets its body copied (slim model came
  back twice). Use a garment-only crop and describe the body in text.
- The waist must be visible to prove fit: tucked plain top, no peplum over it.
- Flat shoes to judge length (with heels a long hem can be intended).
- Archive every attempt (`catalog-archive/<date>-…/`), never delete.
