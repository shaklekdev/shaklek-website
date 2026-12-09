/**
 * "Make it your way" — how the customer would like this cut.
 *
 * ⚠️ THE LABELS WERE REWRITTEN ON 2026-08-27 AND THE IDS WERE NOT. That is
 * rule 1 below, and it is why the rewrite was safe: every order already placed
 * still resolves. Do not "tidy" an id to match its new label.
 *
 * The labels used to name defects -- "Sleeves too short", "Too loose overall",
 * "Waist too tight". An outside reviewer's note, and it is right: on a
 * made-to-order page, negative words invite doubt about quality at the exact
 * moment the customer is deciding to trust you. "It gives the impression there
 * are often manufacturing defects." The garment is not wrong; the customer has
 * a preference. So every label is now the ADJUSTMENT the customer wants rather
 * than the fault they are reporting: "Sleeves a little longer", not "Sleeves
 * too short".
 *
 * The tailor reads the same thing either way -- and arguably reads an
 * instruction more usefully than a complaint.
 *
 * WHY THIS EXISTS: standard sizing asked the customer to pick a letter and
 * said nothing else. Tailored asked for four body measurements and blocked the
 * purchase until it got them. There was nothing in between -- and "in between"
 * is where almost everyone actually lives, because most people know exactly
 * what is wrong with their usual size and own no tape measure.
 *
 * It is also the brand's own story told back as a control: "those lovely
 * shirts you wished had longer sleeves" is on /our-story. This is that
 * sentence, made orderable.
 *
 * DESIGN RULES, all of which matter more than the list itself:
 *
 * 1. THE ID IS STORED, THE LABEL IS DISPLAYED. Labels are copy and will be
 *    reworded; ids reach the database and a tailor's document and must not
 *    move. Renaming an id orphans every order that already carries it.
 *
 * 1b. SHOWN FOR BOTH SIZE MODES since 2026-08-27. These were standard-only,
 *    on the reasoning that a garment cut to the customer's own numbers cannot
 *    be wrong in its size. That stopped being true when the labels were
 *    rewritten from faults into preferences: measurements say what the body
 *    is, not how she likes the garment to sit on it. Founder's call.
 *
 * 2. NOTHING HERE IS AN INSTRUCTION IN CENTIMETRES. The customer is reporting
 *    a habit, not measuring. `sizeChart.ts` already warns that its numbers are
 *    published market charts rather than Shaklek's patterns, and techPack.ts
 *    prints no tolerance it does not have a house standard for. Inventing
 *    "+2cm on the sleeve" here would be the same mistake with more confidence.
 *    The tech pack prints these as the customer's own words, under a heading
 *    that says so, and the workshop decides the amount.
 *
 * 3. THE SERVER RE-RESOLVES EVERY ID. What arrives in a request body is a
 *    suggestion. `resolveFitNotes()` keeps only ids that exist for the
 *    category the server itself resolved, deduped and capped -- same rule as
 *    price, quantity and fabric. Nothing typed by a client reaches the tailor.
 *
 * 4. STANDARD SIZING ONLY. On a tailored order the garment is already cut to
 *    the customer's own numbers, so "my usual M is tight" describes a garment
 *    nobody is making.
 */

export type FitNote = { id: string; label: string };

const SHIRT_NOTES: FitNote[] = [
  { id: "sleeves-short", label: "Sleeves a little longer" },
  { id: "sleeves-long", label: "Sleeves a little shorter" },
  { id: "tight-chest", label: "More room in the chest" },
  { id: "too-loose", label: "A closer fit overall" },
  { id: "body-long", label: "Shorter in the body" },
  { id: "body-short", label: "Longer in the body" },
  { id: "tight-hip", label: "More room at the hip" },
  { id: "tight-arm", label: "Wider at the upper arm" },
];

const PANTS_NOTES: FitNote[] = [
  { id: "legs-long", label: "Shorter in the leg" },
  { id: "legs-short", label: "Longer in the leg" },
  { id: "waist-loose", label: "A closer waist" },
  { id: "waist-tight", label: "More room at the waist" },
  // 2026-12-09 founder: hip and thigh are two separate choices again (the
  // label was "More room at the hip and thigh" 2026-12-06 -> 2026-12-09).
  { id: "tight-hip", label: "More room at the hip" },
  { id: "tight-thigh", label: "More room at the thigh" },
];

const SKIRT_NOTES: FitNote[] = [
  { id: "skirt-long", label: "A shorter length" },
  { id: "skirt-short", label: "A longer length" },
  { id: "waist-loose", label: "A closer waist" },
  { id: "waist-tight", label: "More room at the waist" },
  { id: "tight-hip", label: "More room at the hip" },
  { id: "tight-thigh", label: "More room at the thigh" },
];

const DRESS_NOTES: FitNote[] = [
  { id: "dress-long", label: "A shorter length" },
  { id: "dress-short", label: "A longer length" },
  { id: "tight-chest", label: "More room in the chest" },
  { id: "waist-tight", label: "More room at the waist" },
  { id: "too-loose", label: "A closer fit overall" },
  { id: "tight-hip", label: "More room at the hip" },
];

// THREE PER PIECE (founder 2026-11-20: "on fait 3 par pièce ?"). The three
// most asked-for, and each one is a tailor adjustment with no pattern redraft
// (shaklek-designer review same day). "A closer fit overall" is gone: it means
// a redraft on the darted Buttoned Dress and fights a relaxed cut. The full
// lists above stay as LEGACY_BY_CATEGORY so orders placed before today still
// print their labels on the tech pack and in the cart.
const pick = (list: FitNote[], ids: string[]) => ids.map((id) => list.find((n) => n.id === id)!);

const ABAYA_ALL: FitNote[] = [
  { id: "abaya-longer", label: "A little longer" },
  { id: "abaya-shorter", label: "A little shorter" },
  { id: "sleeves-short", label: "Sleeves a little longer" },
  { id: "abaya-room", label: "A little more room" },
];
// 2026-12-06, fit research (planning/marketing/fit-struggles-research-2026-12.md):
// abaya complaints are length both ways and sleeves; "more room" adds little
// on a cut that is already loose. Kept in ABAYA_ALL so old orders still print.
const ABAYA_NOTES: FitNote[] = pick(ABAYA_ALL, ["abaya-longer", "abaya-shorter", "sleeves-short"]);

const BY_CATEGORY: Record<string, FitNote[]> = {
  // 2026-12-06 fit research: "Sleeves a little shorter" -> "More room at the
  // hip" (the longer length lands on the hip of a pear shape).
  // 2026-12-09 founder: "Sleeves a little longer" competed with the sleeve-length
  // choice -> "Wider at the upper arm" (tight sleeves on the arm are a top-3
  // frustration; a standard-size buyer gives no arm measurement). Wording by GPT,
  // picked by the founder. sleeves-short stays in SHIRT_NOTES so old lines print.
  Shirt: pick(SHIRT_NOTES, ["tight-chest", "tight-hip", "tight-arm"]),
  // 2026-12-09 founder: leg and dress LENGTH bubbles removed, they repeated the
  // customizer's length choice and confused customers ("too repetitive"). A very
  // tall or petite customer picks Tailored (free) and length follows her numbers.
  // "A closer waist" NOT offered: without a reliable waist number (online fitting
  // not yet calibrated) the promise cannot be kept. Old ids stay for printing.
  Pants: pick(PANTS_NOTES, ["tight-hip", "tight-thigh"]),
  Skirt: pick(SKIRT_NOTES, ["tight-hip", "tight-thigh"]), // same rule as trousers/dresses (2026-12-09): no length bubble
  Dress: pick(DRESS_NOTES, ["tight-chest", "tight-hip"]),
  Abaya: ABAYA_NOTES,
};

// PER-PIECE EXTRAS, offered only on pieces that really have the detail
// (founder 2026-12-06: "has to be added only on items that actually have
// pockets"). The Tie-Waist Shirt (utility-shirt) is the only piece with chest
// pockets (construction.ts: two flap chest pockets), and the Batch D ad
// promises "POCKETS 0 · 1 · 2". Two-pocket is the default, so only the
// changes are offered. Same rules as above: ids are stored, labels shown, and
// the server re-resolves them against the SERVER-priced slug.
// Relaxed, Cuffed and Cargo have front side pockets and welt back pockets;
// Pleated has back pockets only (construction.ts, founder 2026-12-06). The
// customer may drop either. Independent choices.
const TROUSER_POCKETS: FitNote[] = [
  { id: "pockets-front-none", label: "No front pockets" },
  { id: "pockets-back-none", label: "No back pockets" },
];

// HIGHER WAIST on every trouser (founder 2026-12-09: the trouser options reel
// shows "HIGHER WAIST" under FIT, so the site has to offer it before the post
// goes out). A construction change (the rise), so it lives with the extras and
// the tech pack prints it as an instruction, not a fit preference.
const HIGHER_WAIST: FitNote = { id: "waist-higher", label: "Higher waist" };

const EXTRA_BY_SLUG: Record<string, { category: string; notes: FitNote[] }> = {
  "wide-leg-trousers": { category: "Pants", notes: [HIGHER_WAIST, ...TROUSER_POCKETS] },
  // Zip Overshirt: no pockets by default; in-seam side pockets on request
  // (founder 2026-12-06), invisible, no volume at the hip.
  "zip-overshirt": { category: "Shirt", notes: [{ id: "pockets-side-add", label: "Side pockets" }] },
  "banded-trousers": { category: "Pants", notes: [HIGHER_WAIST, ...TROUSER_POCKETS] },
  // Pleated: back pockets only (no front pockets, founder 2026-12-06).
  "pleated-trousers": { category: "Pants", notes: [HIGHER_WAIST, ...TROUSER_POCKETS.filter((n) => n.id === "pockets-back-none")] },
  "cargo-trousers": { category: "Pants", notes: [HIGHER_WAIST, ...TROUSER_POCKETS] },
  "utility-shirt": {
    category: "Shirt",
    notes: [
      { id: "pockets-one", label: "One chest pocket" },
      { id: "pockets-none", label: "No chest pockets" },
    ],
  },
};

// Choices that exclude each other: a shirt cannot have one pocket AND none.
// The picker swaps within a group; the server drops a contradictory pair
// rather than guess which one she meant (security review 2026-12-06).
const EXCLUSIVE_GROUPS: string[][] = [["pockets-one", "pockets-none"]];

/** Toggle one note on or off, clearing any choice it excludes. */
export function toggleFitNote(current: string[], id: string): string[] {
  if (current.includes(id)) return current.filter((x) => x !== id);
  const rivals = EXCLUSIVE_GROUPS.find((g) => g.includes(id)) ?? [];
  return [...current.filter((x) => !rivals.includes(x)), id];
}

/** Per-piece extras are CONSTRUCTION changes (a pocket count), not a fit
 *  preference: the tech pack prints them as instructions. */
export function isConstructionNote(id: string): boolean {
  return Object.values(EXTRA_BY_SLUG).some((e) => e.notes.some((n) => n.id === id));
}

// Per-piece replacement of the category's three, when one piece needs a
// different third bubble. Slip Dress (2026-12-06 fit research): fitted at the
// hip in non-stretch linen, so hip room beats chest room.
const BASE_BY_SLUG: Record<string, { category: string; notes: FitNote[] }> = {
  "slip-dress": { category: "Dress", notes: pick(DRESS_NOTES, ["tight-chest", "tight-hip"]) },
};

const LEGACY_BY_CATEGORY: Record<string, FitNote[]> = {
  Abaya: ABAYA_ALL,
  Shirt: SHIRT_NOTES,
  Pants: PANTS_NOTES,
  Skirt: SKIRT_NOTES,
  Dress: DRESS_NOTES,
};

/** The options offered for a category. Empty for anything unrecognised -- an
 *  uploaded design has no category until a stylist reads it, and guessing a
 *  garment's fit vocabulary is worse than not asking. */
export function fitNotesForCategory(category: string, slug?: string): FitNote[] {
  // Object.hasOwn, not a bare index: `BY_CATEGORY["constructor"]` returns a
  // FUNCTION, and the callers that .filter() the result then throw. Not
  // reachable from a request today, but /cart reads a localStorage category
  // straight into here. Security review, 2026-09-12.
  const override = slug && Object.hasOwn(BASE_BY_SLUG, slug) ? BASE_BY_SLUG[slug] : undefined;
  const base =
    override && override.category === category
      ? override.notes
      : Object.hasOwn(BY_CATEGORY, category)
        ? BY_CATEGORY[category]
        : [];
  // The extra applies only when the slug AND the category agree, so a
  // mismatched pair (a stale client, a forged body) never unlocks it.
  const entry = slug && Object.hasOwn(EXTRA_BY_SLUG, slug) ? EXTRA_BY_SLUG[slug] : undefined;
  const extra = entry && entry.category === category ? entry.notes : [];
  return base.length === 0 ? [] : [...base, ...extra];
}

export function fitNoteLabel(category: string, id: string): string | undefined {
  // Offered first, then the pre-2026-11-20 lists, so old orders still read.
  const legacy = Object.hasOwn(LEGACY_BY_CATEGORY, category) ? LEGACY_BY_CATEGORY[category] : [];
  // Per-piece extras are looked up by id alone: the tech pack and the cart
  // only hold the category, and every extra id is unique.
  const extras = Object.values(EXTRA_BY_SLUG).flatMap((e) => e.notes);
  return [...fitNotesForCategory(category), ...legacy, ...extras].find((n) => n.id === id)?.label;
}

/**
 * Server-side resolution. Accepts anything, returns only ids that genuinely
 * exist for this category, in the category's own order, deduped, and never
 * more than the category actually offers. Unknown ids are dropped silently
 * rather than rejected: a stale client should not be able to block a
 * legitimate checkout over an optional field.
 */
export function resolveFitNotes(category: unknown, value: unknown, slug?: unknown): string[] {
  if (typeof category !== "string") return [];
  const allowed = fitNotesForCategory(category, typeof slug === "string" ? slug : undefined);
  if (allowed.length === 0) return [];
  if (!Array.isArray(value)) return [];
  const asked = new Set(value.filter((v): v is string => typeof v === "string"));
  for (const group of EXCLUSIVE_GROUPS) {
    if (group.filter((id) => asked.has(id)).length > 1) group.forEach((id) => asked.delete(id));
  }
  return allowed.filter((n) => asked.has(n.id)).map((n) => n.id);
}
