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
