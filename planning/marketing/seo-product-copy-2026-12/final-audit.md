# Final audit of desc-gpt11.md (2026-12-07)

Method: for each product, ivory base front+back plus every ivory comboImages cell (front+back) composited from catalog.ts. Crops: oversized back, Relaxed waist front/back, Pleated waist front/back, Cargo waist front/back + cargo pocket, Buttoned Abaya necks (4 and 5). Options checked against parameterSliders.ts (render tier, paramSet). Bubbles checked against fitNotesForCategory(item.category, slug), as SizePicker calls it via DesignCustomizer (category=spec.garmentType, slug=item.slug). Unsourced claims checked against construction.ts and tailor-specs/<slug>/base.config.json.

Options (2) and bubbles (3): all 12 match exactly, pocket bubbles included (Relaxed/Cuffed/Cargo front+back, Pleated back only, Tie-Waist one/none). None missing, none invented.

## Must fix
1. Pleated Trousers: "a straight leg or a wide balloon shape that narrows at the ankle". The STRAIGHT option narrows at the ankle too (base front and straight:cropped taper to the hem; construction.ts: "gently narrower towards the ankle"). As written, a customer expects a straight leg that doesn't narrow.
2. Cargo Trousers: "Belt loops frame a waist tie". Front crop: no belt loops at the front, only the drawstring bow. Loops show at the back only. construction.ts: "BELT LOOPS: CONFIRM WITH THE CUSTOMER ... default is none". The claim is wrong per the photo and conflicts with the tailor default.
3. Belt not mentioned: Relaxed Trousers (all 8 cells) and Oversized Shirt (base, short:normal and short:longer fronts) are shown with a brown leather belt. Belts are never included, and no page on the site says so (grep "belt" in src: nothing). Add "belt not included".
4. Buttoned Abaya: every cell shows ivory wide trousers underneath, and the text doesn't say they're not included. Same return risk the Open Abaya line already covers.
5. Open Abaya: "Shown over a long buttoned dress, sold separately" is true only for the maxi photos. The midi cells (midi:narrow, midi:wide) show it over a navy shirt and navy trousers. Say "shown with pieces sold separately", or name both.

## Optional
- Both abayas: "Dropped shoulders ... and its/a matching shayla complete it". Clumsy, and "complete it" doesn't clearly say the shayla is included. No shayla appears in any Buttoned Abaya photo. Use "comes with a matching shayla".
- Wrap Top, first sentence: "The fronts cross into a V neckline, are draped and gathered into a tie at the side, in the same linen". Run-on, and it never names the garment. The longer length's curved, overlapping hem is visible but not mentioned.
- Oversized and Tie-Waist: "regular or longer length". The page button says "Normal". Peplum and Wrap: "Choose the sleeve and overall length" doesn't say short/long or normal/longer.
- Tie-Waist: "The hem is curved". The curve is clear on the longer length only; on normal it is nearly straight (can't tell exactly). Note: construction.ts lists a "Flap pocket on the upper sleeve" that no photo shows. That's a tech-pack risk, not copy (copy rightly omits it).
- Oversized: "loose shoulders" is vague. The other pieces say "dropped shoulders".
- Format: the benchmark template is 2-4 sentences, 40-70 words. Ten of 12 are over 70 words (Peplum 91, Tie-Waist 82); most have 5-6 sentences. The fabric line is inconsistent: "100% linen" on 5 pieces, "the linen" or "light linen" on the others. "Softens with washing" is sourced (faq page). No salesy lines found.
- Not copy: Cargo wide:full BACK shows a balloon leg narrowing at the hem, while its front is a straight wide leg. That's a photo inconsistency. Tie-Waist short:normal has a combo photo in only 2 of 4 colours.

## Pass (every claim checked, photo or spec agrees, can't-tell noted)
- Oversized: collar, button front, back yoke + pleat (crop), curved hem higher at the sides, short/long × normal/longer. Buttoned cuffs: can't tell in the photo (rolled in front views); the spec confirms.
- Relaxed: high waist, one pleat a side, belt loops, fly seam, back welts (crop). Front pockets and the button: can't tell; the spec confirms. Belt: see must-fix 3.
- Peplum: band collar, deep V, buttons to the peplum hem, waistband, gathered peplum, puff sleeves, deep cuffs (long), narrow band (short), back seams. Three buttons: can't tell; the spec confirms.
- Cuffed: flat turned-up cuff on all four cells. Zip/button, pockets and "shaped at the back" are hidden by the blouse; base.config confirms back darts, zip + 1 button, side pockets and welts.
- Wrap: crossover V, drape gathered into a side tie, long sleeves in a narrow band, plain back.
- Pleated: two pleats a side, belt loops, zip fly, back welts (crop), roomy hip, no front pockets. Button: not visible; the spec confirms.
- Cargo: drawstring bow at the front, flap cargo pockets with a button, front pocket (hand in it), back welts.
- Tie-Waist: pointed collar, two buttoned-flap chest pockets, drawstring channel with bow, turned-up short cuffs, buttoned long cuffs.
- Open Abaya: no collar, wide flat front band, turned-out cuffs on narrow and wide sleeves, shayla worn, midi/maxi × narrow/wide. Dropped shoulder: can't tell; the spec confirms.
- Buttoned Abaya: collarless round neck with a V to the first frog (crop), black frogs, 4/5 shown, open below the last.
- Slip: sleeveless, A-line, no waist seam, high round neck or V, midi/maxi. All correct.
- Buttoned Dress: waist seam, button column, side-seam pockets (hands in), collar on V only, sleeveless. Covered buttons: can't tell at this resolution; the spec confirms.
