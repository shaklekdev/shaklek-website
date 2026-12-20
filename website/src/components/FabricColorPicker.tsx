"use client";

import { colors } from "@/data/colors";
import { FABRIC_OPTIONS, SELLABLE_FABRICS } from "@/data/fabrics";
import type { Fabric } from "@/data/designSpec";

// One string, two places (see the note beside it below). Founder's wording.
export const SHADE_NOTE = "Colours may vary slightly on screen.";

export default function FabricColorPicker({
  fabric,
  color,
  onFabricChange,
  onColorChange,
  available,
  soldOut = [],
}: {
  fabric: Fabric;
  color: string;
  /** The colours this piece is photographed in. Every piece used to show all
   *  four, so a White Open Abaya and a Navy dress could be put in the cart
   *  with no photograph behind them (founder caught it on staging,
   *  2026-10-11). The server refuses anything outside this list too. */
  available: string[];
  /** Colours whose linen has run out for this piece. Still shown, crossed out,
   *  so the customer sees the range rather than a colour silently vanishing. */
  soldOut?: string[];
  onFabricChange: (fabric: Fabric) => void;
  onColorChange: (color: string) => void;
}) {
  // One sellable fabric today (linen), so this is a statement of what the
  // piece is made of rather than a choice. Rendering it as a two-button
  // toggle with one button dead would be a control that punishes the tap.
  // The moment a second fabric goes `available` in fabrics.ts it becomes a
  // real toggle again, with no change here.
  const single = SELLABLE_FABRICS.length === 1 ? SELLABLE_FABRICS[0] : null;
  const upcoming = FABRIC_OPTIONS.filter((f) => !f.available);

  // TWO ROWS, not one. "Organic cotton coming soon" made the right-hand block
  // two lines tall, and `items-center` then centred that whole block against a
  // single row of colour dots -- so the 100% linen box floated above the dots
  // instead of sitting level with them. The box now shares a row with the dots
  // and the note drops underneath the pair.
  return (
    /* PHONES (below lg): name and swatches share ONE line, so the colours sit
       on the first screen with the photo (founder ok 2026-11-18). The name
       may wrap onto two lines ("Burgundy, sold out"); the swatches never wrap
       and never shrink. Desktop keeps the name above the swatches. */
    <div className="mt-2 flex min-h-9 items-center gap-3 lg:mt-5 lg:block lg:min-h-0">
      {/* THE COLOUR NAME, VISIBLE. Founder, 2026-11-13: on mobile the name
          lived only in title/aria-label, so a customer could not tell us which
          colour she wanted (an offline order hit this). aria-live so a screen
          reader hears the change on tap. */}
      <p className="min-w-0 text-[13px] leading-tight text-text-2 lg:mb-2 lg:leading-normal" aria-live="polite">
        <span className="uppercase tracking-[0.14em] text-text-2">Colour:</span>{" "}
        <span className="text-text">{color}</span>
        {soldOut.includes(color) ? <span className="text-text-2">, sold out</span> : null}
      </p>
      <div className="flex shrink-0 items-center justify-between gap-4 lg:flex-wrap">
      <div className="flex items-center gap-3 lg:flex-wrap">
        {colors.filter((c) => available.includes(c.name)).map((c) => (
          <button
            key={c.name}
            aria-label={soldOut.includes(c.name) ? `${c.name}, sold out` : c.name}
            title={soldOut.includes(c.name) ? `${c.name}: sold out` : c.name}
            aria-pressed={c.name === color}
            onClick={() => onColorChange(c.name)}
            /* ⚠️ THE CHIP IS A PHOTOGRAPH OF THE CLOTH, not a flat colour.
               The hex stays as the background underneath it so the chip is
               never blank while the image loads, and so it still reads on a
               surface that cannot fetch one. Bigger than the old 24px dot,
               because a weave has to be visible to be worth showing. */
            /* ::before -inset-1 makes the 36px chip a 44px tap target (gap-3 keeps
               neighbours from overlapping) -- founder review 2026-11-11. */
            className={`relative h-7 w-7 lg:h-9 lg:w-9 rounded-full border-2 bg-cover bg-center transition-all before:absolute before:-inset-2 before:content-[''] ${
              c.name === color ? "border-accent scale-110" : "border-transparent"
            } ${
              soldOut.includes(c.name)
                ? "opacity-40 after:absolute after:left-1/2 after:top-1/2 after:h-[2px] after:w-[130%] after:-translate-x-1/2 after:-translate-y-1/2 after:-rotate-45 after:bg-text after:content-['']"
                : ""
            }`}
            style={{ backgroundColor: c.hex, backgroundImage: `url(${c.swatch})` }}
          />
        ))}
      </div>

      {single ? (
        /* The fabric NAME now sits on the photograph itself -- see FABRIC_BADGE
           in CustomizeParameters.tsx. Reviewer, 2026-08-27: "100% linen is a
           big asset but it gets lost in the information, up in the top right."
           It was a bordered box competing with the colour dots for the same
           corner. Rendering it twice would be worse than rendering it badly. */
        null
      ) : (
        <div className="flex shrink-0 gap-1.5 border border-border-strong p-1">
          {SELLABLE_FABRICS.map((f) => (
            <button
              key={f.id}
              onClick={() => onFabricChange(f.id)}
              aria-pressed={fabric === f.id}
              className={`px-3 py-1.5 text-xs transition-colors ${
                fabric === f.id ? "bg-text text-white" : "text-text-2"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
      </div>
      {/* ⚠️ THE SHADE DISCLAIMER, AND IT IS NOT BOILERPLATE. Founder,
          2026-09-20: refer people "to the actual fabric pictures for exact
          shades". The chips above ARE photographs of her cloth, so this line
          tells a customer that what they are looking at is the real thing and
          that a screen is the variable, not the linen. It matters because
          every GARMENT photograph in the catalogue is still rendered, so the
          dress in the picture and the chip beside it can disagree until those
          are renormalised -- see fabric-swatch-per-colour in OPEN.md. Until
          then this line is what makes the chip the reference, not the photo.
          Founder, 2026-09-20, on a draft that said "colours shift from one
          screen to another": "we don't say colors shifts, we say color may
          vary". Keep the retail phrasing; do not describe what a screen does,
          and do not call the chips "true shades" (an exact match is not
          something we can promise). */}
      {/* Below lg this same line is rendered by DesignCustomizer, in the one
          footnote at the end of the page, so it does not push the option
          chips off the screen. It is shown exactly once at every width. */}
      <p className="mt-3 hidden text-[11px] leading-relaxed text-text-3 lg:block">
        {SHADE_NOTE}
      </p>
      {/* ⚠️ NO "COMING SOON" LINE. Founder, 2026-09-14: "we need to remove the
          coming soon thing from everywhere, I still see it." This rendered
          "Organic cotton coming soon" off the switched-off entry in fabrics.ts,
          which advertised a fabric with no date, no quote and no commitment to
          buy it. The fabric entry STAYS switched off rather than deleted, per
          CLAUDE.md; what has gone is telling customers it is on its way. */}
    </div>
  );
}
