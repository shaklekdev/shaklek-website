import type { CatalogItem } from "@/data/catalog";
import { includedWith } from "@/data/catalog";
import { paramsForCategory } from "@/data/parameterSliders";
import { fitNotesForCategory } from "@/data/fitNotes";
import { PRODUCT_INTRO } from "@/data/productDescriptions";

/**
 * Product description, server-rendered so search engines read it. Intro from
 * data/productDescriptions.ts; both lists DERIVED from the same data the
 * customizer and SizePicker use (render-tier sliders only: premium-tier
 * options are not customer-choosable), so they cannot claim an option the page
 * does not offer.
 */
// globals.css styles h3 UNLAYERED (18px, display serif), which beats Tailwind's
// layered text-[11px]: the labels rendered as 18px serif capitals. Inline wins.
const LABEL = { fontSize: 11, fontFamily: "inherit" } as const;

export default function ProductDescription({ item }: { item: CatalogItem }) {
  const intro = PRODUCT_INTRO[item.slug];
  if (!intro) return null;

  const choices = (paramsForCategory(item.paramSet ?? item.category) ?? [])
    .filter((p) => p.tier === "render")
    // One-letter option texts stay as written: "V" lowercased read "round or v".
    .map((p) => ({
      name: p.name,
      values: p.options.map((o) => (o.text.length > 1 ? o.text.toLowerCase() : o.text)).join(" or "),
    }));
  const adjustments = fitNotesForCategory(item.category, item.slug).map((n) => n.label);
  const included = includedWith(item.category);

  return (
    <section aria-labelledby="product-description" className="mx-auto w-full max-w-xl px-4 pb-10 sm:px-6 lg:max-w-5xl">
      <h2 id="product-description" className="border-t border-border pt-8 text-lg text-text">Description</h2>
      <div className="mt-4 grid gap-6 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <p className="text-[14px] leading-relaxed text-text-2">{intro}</p>
        <div className="space-y-5 text-[13px] text-text-2">
          {choices.length > 0 && (
            <div>
              <h3 style={LABEL} className="tracking-wide text-text-2 uppercase">Choose</h3>
              <ul role="list" className="mt-2 space-y-1">
                {choices.map((c) => (
                  <li key={c.name}>
                    {c.name}: {c.values}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {adjustments.length > 0 && (
            <div>
              <h3 style={LABEL} className="tracking-wide text-text-2 uppercase">You can also ask for</h3>
              <ul role="list" className="mt-2 space-y-1">
                {adjustments.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          )}
          {included.length > 0 && (
            <p>
              Comes with a matching shayla. The pieces worn underneath are sold separately.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
