import Link from "next/link";
import { SET_FIXED_PAIRS, SET_TOPS, setPriceFor } from "@/data/sets";

// THE SET PRIVILEGE on the home page, founder 2026-12-02: people landing on the
// home page must see it, not only on a product page. Right under the hero.
// Renders nothing while the set offer is off (src/data/sets.ts).
//
// ⚠️ A PRICE OF ITS OWN: never "% off", "instead of" or a crossed-out figure
// without the DET special-offer permit. "Bought separately" states our own
// list prices added up -- founder's call, 2026-12-02.
export default function SetPrivilege() {
  const price = setPriceFor(SET_TOPS[0]);
  if (!price) return null;
  // Dress + abaya (founder 2026-12-03): one line under the main offer.
  const dress = setPriceFor(SET_FIXED_PAIRS[0][0]);
  return (
    <section className="border-y border-border bg-surface-2 px-6 py-10 text-center">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-text">THE SET PRIVILEGE</p>
      <p className="mt-2 text-sm text-text-2">Any top + any trousers from our collection</p>
      <p className="mt-3 font-display text-4xl text-text">
        AED {price.aed} <span className="font-sans text-sm text-text-2">for both pieces</span>
      </p>
      <p className="mt-1 text-xs text-text-2">
        Bought separately: AED {price.separately.toLocaleString("en-US")}
      </p>
      {dress ? (
        <p className="mt-4 text-sm text-text">
          A dress + its abaya: <span className="font-display text-xl">AED {dress.aed.toLocaleString("en-US")}</span>
        </p>
      ) : null}
      {dress ? (
        <p className="mt-1 text-xs text-text-2">Bought separately: AED {dress.separately.toLocaleString("en-US")}</p>
      ) : null}
      <Link
        href="/catalog"
        className="mt-6 inline-block rounded-full bg-accent px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-90"
      >
        Choose your set
      </Link>
    </section>
  );
}
