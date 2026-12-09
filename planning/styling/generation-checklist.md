# Before EVERY image generation (founder, 2026-11-20)

"Avant chaque génération, check qu'on est aligné avec le guide et les erreurs loguées."
Sources: CLAUDE.md §1, §4b, §5, §7, plus design-knowledge.md §4, §5, §8, §9, §10. Run every line. If one fails, fix the plan, do not generate.

1. **Asked for?** Every change is something she asked for, in her words. Nothing extra: no epaulettes, no extra buttons, no new trims.
2. **Base image.** Start from the real catalogue photo, or from the last APPROVED image. Never start from a rejected mock-up.
3. **Chain.** At most 2 edits on the same image lineage. Beyond that the face degrades: go back to the clean source.
4. **Model.** Use Pro for fine trims, closures, aakad, or anything on a folded band. Flash only for colour or fabric changes on the whole garment. Pro 2K when she has to choose between thin trims.
5. **Reference.** If she drew it in the sketch tool (`planning/styling/sketches/`, see `tools/sketch/README.md`), her drawing IS the reference: edit the same base she drew on. Otherwise: Pass a labelled reference board: our real linen swatch, her real trim or frog photo, the layout. Prose alone does not work.
6. **Founder rules.**
   - Ivory: no navy, no yellow gold. Camel or pearly.
   - A wide band is tone-on-tone. Shine goes only on small details.
   - The Open Abaya stays open: trim on the band's free edge, never a double row of aakad on the band (it looks military).
   - Aakad are small woven-cord balls (~8 to 10 mm), never big or flat.
   - Officer collar: the trim covers the collar and continues WITHOUT A BREAK down the opening (founder rule 10, 2026-11-21, refs planning/styling/inspiration-cols-2026-11-21/). Never a collar trim that stops at the collar seam.
7. **Prompt.**
   - Describe the end state.
   - Name everything that must stay: face, pose, shoes, background, framing.
   - Give exact trim positions, width and colour.
8. **Cost.** State the cost and get a clear "go" before running.
9. **After the call, before showing her:** composite the result side by side with its source.
   - Check the FACE.
   - Check the asked-for detail in a zoom.
   - If either fails, do not show it as a success.
10. **Stop after 2 failures** of the same kind. Change the approach and say so.
11. **Archive** every output to catalog-archive/ as JPEG q92, and log her verdict in design-knowledge.md.
- **Small details (aakad size, a tip, a knot): edit a ZOOMED CROP, not the full-length photo.** Crop the zone, upscale, edit it with a reference where the detail is already at the right size ON a garment (never a close-up of the object alone), state size relative to something visible ('half the width of the braid'), then paste back with a feathered patch. Worked first try on the white skirt aakad after 3 full-frame failures (2026-11-22).
- **Fabric = our FLUID linen (founder 2026-11-22).** Every mock-up shows soft linen that drapes and folds, never crisp tailoring or stiff structure (shoulder pad allowed). Pass a real Shaklek catalogue photo as the fabric reference.
- **Retouches = local-edit.mjs on a clean MASTER, never a full-frame edit of an edited image.** One master per piece (check backdrop R-G and face before accepting), then every change via local-edit.mjs (crop, edit, colour-match, paste). Full-frame edits re-render the face and add pink each pass (2026-11-22).

## Men's line and any shape option (added 2026-11-22 after 5 wasted widening calls)
12. **Open the recipe first.** Trousers/shorts: CLAUDE.md §4b, line by line. Colours: §3 + `website/scripts/catalog/colourways/README.md`. Quote the recipe line you follow in the proposal. Men's garments use the same recipes as women's.
13. **Shape cells build from the cell that already has the property** (§4b): straight:cropped and wide:full from the base; wide:cropped from wide:full; oversize-short from oversize-long.
14. **Model per edit (§4b table):** shorten / recolour / widen a FRONT = Flash. Widen a BACK / remove a taper = Pro. Do not "upgrade" to Pro by default: Pro on a front widening returned the base 4 times (2026-11-22).
15. **Numbers, not adjectives.** Give width and length as proportions of a body measure taken from the approved image ("each leg at the knee is 1.6x its current width", "the hem ends at the ankle bone"). "Wide", "oversized", "relaxed" get ignored.
16. **Never put an un-wanted-shape image in the call.** If our base photo is passed as a style reference, the model copies its shape (2026-11-22, plan B). Reference only the image that HAS the target shape, cropped to it.
17. **Verify the asked property with a measurement that works on THIS image** (per-row background from the outer 6%; test it on a known case first: it saturated at 0.998 on 2026-11-22 = broken instrument), plus a side-by-side at the same height, labelled, before showing her.
18. **Colours after shapes, in families:** approve all White cells first; Ivory = same prompt with only the colour word changed; Navy master by generation, then deterministic recolour inside a family (`colourways/recolour.mjs`, free; dark-to-light is bad). Compare EVERY derived cell to its source at 450px for design drift (13 of 52 drifted on 2026-10-11).
19. **Batch, don't hand-run:** `run-batch.mjs` (verify + retry, Flash then Pro escalation) once the prompt is proven on one cell.
20. **Widening a trouser on the men's master FAILED 18 times on 2026-11-22** (~$1.55): Pro and Flash edits, numeric targets, width references, navy-first per §4b, cropping to the women's chest-to-feet framing, a hand warp then Pro clean-up (Pro re-narrowed it). Best result +13% (not visible). Do not retry these. Untested: pure text-to-image with no image at all.
21. **Controlled test 2026-11-22:** the same Flash "1.5x wider" prompt on the WOMEN's cargo navy base (widened in one go in Aug) now changes nothing (leg span 0.602 -> 0.612, image re-rendered, diff 4.4). Nano Banana 2 (gemini-3.1-flash-image) on the men's crop: +5%. So the Aug one-shot widening is NOT reproducible today; it is not the men's photo. API shows the same model versions (2.0 / 3.0) and the changelog lists no change, so the cause is unproven (silent behaviour change, or an Aug prompt we no longer have). What works today: crop without the face, then CHAIN Pro passes with explicit percentages (~+10% per pass; pass 2 ≈ +20-24%, pass 3 adds nothing).
22. **Shape recipe that worked (2026-11-22, men's trousers):** get the CONSTRUCTION right first (fresh 3-ref generation copies a garment faithfully, defects included, so pick a reference whose crotch/inner seams are correct), shorten with a Flash edit, then add VOLUME with 2 chained Pro passes ('about 30% / 25% more volume, soft fluid folds' + keep crotch, length, waist). Edits never fix construction (crotch, inner seams): 3 failures incl. her drawing. Check Google AI Studio prepaid credit before a batch (402 = depleted).
- Sfifa = the very edge of the garment, no linen visible beyond it (founder 2026-11-22). Say it in the prompt and check the crop before showing.

## Learned 2026-12-07 (Zip Skirt)
23. **Moving a detail (zip end, slit start): DRAW it on the image, then a Pro local-edit "turn the drawing into a real zip".** Worked first try after a prose Pro edit changed nothing and two hand composites were rejected as "not clean". Draw flat shapes in roughly the right colours (fabric patch + zip stripe + slider).
24. **Widening a skirt also lengthens it.** 5 tries (Flash x2, Pro full x2, Pro local x2, incl. a red guide line for the hem) all came back 5-7% longer. Do NOT retry: generate the straight cut FRESH from a real reference photo that already has the target width AND length (§4c).
25. **Extend the canvas before any length option:** the base framing stopped at mid-shin, so maxi could not show. Pad + Flash "complete the figure to the feet" worked first try ($0.04).
26. **Length wrong but shape right (the AI lengthened while widening): do NOT cut rows or redraw the hem.** Keep the generated image and SQUASH only the part of the garment below the hands vertically, so its OWN generated hem lands on the target line; then take everything below the hem from the approved sibling (legs, shoes), joined on a straight line fitted to the hem of each panel. Founder approved first time (Zip Skirt midi:straight, 2026-12-09, $0). Cutting rows or redrawing the hem was rejected twice as "not clean".
27. **Detail fix failing twice on Gemini → GPT, not hand composites.** gpt-image-2 masked edit (catalog-archive/2026-12-07-zip-skirt/gpt-edit.mjs, ~$0.18 at 1024x1536 high) removed the bottom zip slider and drew a clean straight slit first try, keeping zip height; drift outside the mask small (face 5.5, hands 4.3 mean abs diff). Before it, ~10 Gemini + pixel-composite attempts on the same fix were all rejected (2026-12-09). gpt-image-1 no longer exists on our key.
28. **Back views with GPT, no mask, from each approved front:** gpt-image-2, prompt "same woman, same outfit, seen from DIRECTLY BEHIND, same framing" + back construction + "EXACTLY the same length, hem height, width and cut". 4/4 approved first try (Zip Skirt, 2026-12-09, $0.72). Check hem-to-ankle distance side by side (the hem metric locks onto the sandals).
