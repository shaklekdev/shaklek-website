// THE SET PRICE, founder 2026-12-02: "we're selling 0 so we can at least gain
// our first customers". A top bought with ITS matching trousers costs AED 876
// together (each piece at 75% of its price: 549 + 619 -> 412 + 464).
// MIX AND MATCH, founder 2026-12-02: ANY of the four tops with ANY of the four
// trousers, any colours.
// DRESS + ABAYA, founder 2026-12-03 ("what matters is to sell"): FIXED pairs
// only, by her styling rule (catalog.ts COMPLETE_THE_LOOK): Buttoned Dress
// with the Open Abaya, Slip Dress with the Buttoned Abaya -- never Buttoned
// Dress with Buttoned Abaya. 849 + 999 -> 637 + 749 = 1,386.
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
// HIGH-NECK TOP joined 2026-12-14 (founder: "ok pour 1"), same 549 so the set stays 876.
export const SET_TOPS = ["oversized-shirt", "structured-blouse", "wrap-top", "utility-shirt", "high-neck-top"] as const;
export const SET_BOTTOMS = ["wide-leg-trousers", "banded-trousers", "pleated-trousers", "cargo-trousers"] as const;

// Fixed pairs, [dress, abaya]. Disjoint: each piece is in one pair only.
export const SET_FIXED_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["buttoned-dress", "open-abaya"],
  ["slip-dress", "buttoned-abaya"],
];

/** The fixed partner of a dress or abaya, or null. */
export function fixedPartner(slug: string): string | null {
  for (const [a, b] of SET_FIXED_PAIRS) {
    if (slug === a) return b;
    if (slug === b) return a;
  }
  return null;
}

/** True when the piece takes part in any set (either kind). */
export function inSetOffer(slug: string): boolean {
  return setSide(slug) !== null || fixedPartner(slug) !== null;
}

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
): { aed: number; separately: number; from: boolean; partner: string | null; partnerName: string | null } | null {
  if (!on) return null;
  const own = priceOf(slug);
  if (own === undefined) return null;

  // A dress or abaya: priced with its one fixed partner.
  const fixed = fixedPartner(slug);
  if (fixed) {
    const other = priceOf(fixed);
    if (other === undefined) return null;
    return {
      aed: setUnitPrice(own) + setUnitPrice(other),
      separately: own + other,
      from: false,
      partner: fixed,
      partnerName: catalog.find((c) => c.slug === fixed)?.name ?? null,
    };
  }

  const side = setSide(slug);
  if (!side) return null;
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
    partner: null,
    partnerName: null,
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

  // Hand `sets` units out line by line to the lines matching `belongs`.
  const assign = (belongs: (slug: string) => boolean, sets: number) => {
    let left = sets;
    lines.forEach((l, i) => {
      if (!belongs(l.slug) || left === 0) return;
      const take = Math.min(l.quantity, left);
      units[i] = take;
      left -= take;
    });
  };
  const count = (belongs: (slug: string) => boolean) =>
    lines.reduce((n, l) => n + (belongs(l.slug) ? l.quantity : 0), 0);

  // Mix and match: any top with any trousers.
  const isTop = (slug: string) => setSide(slug) === "top";
  const isBottom = (slug: string) => setSide(slug) === "bottom";
  const mixed = Math.min(count(isTop), count(isBottom));
  assign(isTop, mixed);
  assign(isBottom, mixed);

  // Fixed pairs: each dress only with its own abaya.
  for (const [a, b] of SET_FIXED_PAIRS) {
    const isA = (slug: string) => slug === a;
    const isB = (slug: string) => slug === b;
    const pairs = Math.min(count(isA), count(isB));
    assign(isA, pairs);
    assign(isB, pairs);
  }
  return units;
}

/**
 * The sets in an order as (top, trousers) or (dress, abaya) pairs, each with how many times it
 * occurs: tops and trousers are paired in cart order. For the Stripe page,
 * which shows one line per set at the set's own price.
 */
export function setPairsIn<T extends { slug: string; setUnits: number }>(
  lines: T[],
): { top: T; bottom: T; count: number }[] {
  const expand = (belongs: (slug: string) => boolean) =>
    lines.flatMap((l) => (belongs(l.slug) ? Array<T>(l.setUnits).fill(l) : []));
  const pairs: { top: T; bottom: T; count: number }[] = [];
  const zip = (firsts: T[], seconds: T[]) =>
    firsts.forEach((top, i) => {
      const bottom = seconds[i];
      if (!bottom) return;
      const last = pairs[pairs.length - 1];
      if (last && last.top === top && last.bottom === bottom) last.count += 1;
      else pairs.push({ top, bottom, count: 1 });
    });
  zip(expand((s) => setSide(s) === "top"), expand((s) => setSide(s) === "bottom"));
  for (const [a, b] of SET_FIXED_PAIRS) zip(expand((s) => s === a), expand((s) => s === b));
  return pairs;
}

/** What a line costs, given how many of its units are in a set. */
export function lineTotal(price: number, quantity: number, setUnits: number): number {
  return price * (quantity - setUnits) + setUnitPrice(price) * setUnits;
}
