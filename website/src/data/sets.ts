// THE SET PRICE, founder 2026-12-02: "we're selling 0 so we can at least gain
// our first customers". A top bought with ITS matching trousers costs AED 876
// together (each piece at 75% of its price: 549 + 619 -> 412 + 464).
// MIX AND MATCH, founder 2026-12-02: ANY of the four tops with ANY of the four
// trousers, any colours. Dresses and abayas are not part of it.
//
// ⚠️ SHOWN AS A PRICE OF ITS OWN, NEVER AS A REDUCTION. Founder's decision
// 2026-12-02 after reading Dubai Executive Council Resolution 13/2011 (fine 43:
// "Holding sale, clearance, or promotional offers ... without a permit",
// AED 10,000; fee 75: special-offer permit AED 2,500 / 15 days). So the site
// never says "% off", "save" or "discount", never crosses out 1,168, and never
// shows a set piece at 412 / 464: the cart and Stripe show one "The set" line at
// 876. SET_PERCENT_OFF below is internal arithmetic only -- do not render it.
// If a "25% off" message is ever wanted, that needs the DET permit first.
//
// Switch: NEXT_PUBLIC_SET_OFFER=true in Amplify, then REBUILD. NEXT_PUBLIC_ is
// inlined at build time into server and client alike, so it needs no
// build-spec allowlist entry (the Meta pixel id works the same way), but
// flipping it in the console alone does nothing until a new build.
// Read `=== "true"`, never `!== "false"`: a variable that never reaches the
// app means OFF, the same rule as STORE_OPEN.
//
// ⚠️ NON-STACKING, founder 2026-12-02: when the set price applies, no promotion
// code may be used on the order. Enforced in /api/orders, not just hidden in
// the cart.
//
// One source for the server (src/lib/pricing.ts) and the cart, so the total the
// customer sees and the amount Stripe charges are computed by the same code.

import { catalog } from "@/data/catalog";

export const SET_OFFER_ON = process.env.NEXT_PUBLIC_SET_OFFER === "true";

export const SET_PERCENT_OFF = 25;

// Which pieces count. By slug, not by category: a future top or trousers joins
// the set price only when someone decides it should.
export const SET_TOPS = ["oversized-shirt", "structured-blouse", "wrap-top", "utility-shirt"] as const;
export const SET_BOTTOMS = ["wide-leg-trousers", "banded-trousers", "pleated-trousers", "cargo-trousers"] as const;

export type SetSide = "top" | "bottom";

export function setSide(slug: string): SetSide | null {
  if ((SET_TOPS as readonly string[]).includes(slug)) return "top";
  if ((SET_BOTTOMS as readonly string[]).includes(slug)) return "bottom";
  return null;
}

/** Unit price inside a set, whole dirhams. */
export function setUnitPrice(price: number): number {
  return Math.round((price * (100 - SET_PERCENT_OFF)) / 100);
}

const priceOf = (slug: string) => catalog.find((c) => c.slug === slug)?.price;

/**
 * What a set containing this piece costs, or null when the piece is not in the
 * set offer or the offer is off. `from` is true when the other side's prices
 * differ, so the figure is the lowest one (today every top is 549 and every
 * trousers 619, so it is always exactly 876).
 */
export function setPriceFor(
  slug: string,
  on: boolean = SET_OFFER_ON,
): { aed: number; separately: number; from: boolean } | null {
  const side = on ? setSide(slug) : null;
  const own = priceOf(slug);
  if (!side || own === undefined) return null;
  const others = (side === "top" ? SET_BOTTOMS : SET_TOPS)
    .map(priceOf)
    .filter((p): p is number => p !== undefined)
    .map((p) => ({ set: setUnitPrice(own) + setUnitPrice(p), separately: own + p }));
  if (!others.length) return null;
  const cheapest = others.reduce((a, b) => (b.set < a.set ? b : a));
  return {
    aed: cheapest.set,
    // Our own list prices added up, for "Bought separately: AED 1,168". A
    // statement of today's prices, never shown crossed out or as "instead of".
    separately: cheapest.separately,
    from: others.some((o) => o.set !== cheapest.set),
  };
}

type Line = { slug: string; quantity: number };

/**
 * How many units of each line are priced as part of a set, positionally
 * aligned with `lines`. Sets = min(tops, trousers) across the whole order:
 * one shirt + one trousers = one set; two shirts + one trousers = one set and
 * one shirt at its own price. Returns all zeros when the offer is off, so
 * callers need no separate switch check.
 */
export function setUnitsFor(lines: Line[], on: boolean = SET_OFFER_ON): number[] {
  const units = lines.map(() => 0);
  if (!on) return units;

  const count = (side: SetSide) =>
    lines.reduce((n, l) => n + (setSide(l.slug) === side ? l.quantity : 0), 0);
  const sets = Math.min(count("top"), count("bottom"));
  if (!sets) return units;

  // Hand the sets out line by line, the same number on each side.
  for (const side of ["top", "bottom"] as const) {
    let left = sets;
    lines.forEach((l, i) => {
      if (setSide(l.slug) !== side || left === 0) return;
      const take = Math.min(l.quantity, left);
      units[i] = take;
      left -= take;
    });
  }
  return units;
}

/**
 * The sets in an order as (top, trousers) pairs, each with how many times it
 * occurs: tops and trousers are paired in cart order. For the Stripe page,
 * which shows one line per set at the set's own price.
 */
export function setPairsIn<T extends { slug: string; setUnits: number }>(
  lines: T[],
): { top: T; bottom: T; count: number }[] {
  const expand = (side: SetSide) =>
    lines.flatMap((l) => (setSide(l.slug) === side ? Array<T>(l.setUnits).fill(l) : []));
  const tops = expand("top");
  const bottoms = expand("bottom");
  const pairs: { top: T; bottom: T; count: number }[] = [];
  tops.forEach((top, i) => {
    const bottom = bottoms[i];
    if (!bottom) return;
    const last = pairs[pairs.length - 1];
    if (last && last.top === top && last.bottom === bottom) last.count += 1;
    else pairs.push({ top, bottom, count: 1 });
  });
  return pairs;
}

/** What a line costs, given how many of its units are in a set. */
export function lineTotal(price: number, quantity: number, setUnits: number): number {
  return price * (quantity - setUnits) + setUnitPrice(price) * setUnits;
}
