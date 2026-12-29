import Link from "next/link";
import { SET_TOPS, setPriceFor } from "@/data/sets";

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
  // Top + trousers only, founder 2026-12-29 ("let's just focus on the top and
  // pants"). The dress + abaya set still exists and shows on its product pages.
  return (
    <section className="border-y border-border bg-surface-2 px-6 py-10 text-center">
      <h2 className="tracking-[0.2em] text-text">THE SET PRIVILEGE</h2>
      <p className="mt-3 text-sm text-text">Any top + any trousers</p>
      <p className="mt-3 font-display text-4xl text-text">AED {price.aed.toLocaleString("en-US")}</p>
      <p className="mt-1 text-xs text-text-2">
        Bought separately: AED {price.separately.toLocaleString("en-US")}
      </p>
      <Link
        href="/catalog"
        className="mt-6 inline-block rounded-full bg-accent px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-90"
      >
        Choose your set
      </Link>
    </section>
  );
}
