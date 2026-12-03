import { issueFittingToken } from "@/lib/orderAccess";
// Shared by /api/orders (fallback path, used when Stripe isn't configured)
// and /api/webhooks/stripe (real path, fires once Stripe confirms payment).
// Needs RESEND_API_KEY to actually send — logs instead when it's unset, so
// neither caller ever throws just because email isn't wired up yet.


// With promotion codes enabled, the total persisted against an order is what
// Stripe actually collected, while the item rows still carry catalog prices.
// Without naming the gap, a discounted confirmation lists items summing to
// AED 390 and then a total of AED 3.90 -- which reads as a broken email to
// the customer and as a pricing error to the stylist. Derived, not stored:
// nothing new has to be persisted to say it truthfully.
import { orderRef } from "@/lib/orderRef";
import { catalog, includedWith } from "@/data/catalog";
import { chosenLabelsForName, paramKeyFor } from "@/data/parameterSliders";
import { buildEmail, type MailRow } from "@/lib/mail";
import { inSetOffer, setUnitPrice } from "@/data/sets";

// A garment sold as part of a set (src/data/sets.ts) is stored at its set unit
// price (412 / 464 / 637 / 749). Founder 2026-12-03: the receipt must not list
// those -- it shows the pieces as "Part of the set" and one line for the set.
// Derived from name + price, not from the switch, so an order placed while the
// offer was on still reads right after it is switched off.
export function isSetPiece(item: { name: string; price: number }): boolean {
  const c = catalog.find((x) => x.name === item.name);
  if (!c || !inSetOffer(c.slug)) return false;
  return item.price !== c.price && item.price === setUnitPrice(c.price);
}

export function discountLine(items: { price: number; quantity?: number }[], total: number): number {
  const subtotal = items.reduce((sum, i) => sum + i.price * (i.quantity ?? 1), 0);
  const discount = subtotal - total;
  // Only a real reduction counts. Rounding noise and any case where the
  // charge exceeds the subtotal (shipping, tax) is left unannotated rather
  // than shown as a negative discount.
  return discount > 0.005 ? discount : 0;
}

export type NotifyOrderItem = {
  name: string;
  // Server-resolved category; used to name what the price includes (the
  // abaya's shayla) on both emails.
  category?: string | null;
  // Units of this line. Server-resolved before it reaches here (see
  // src/lib/pricing.ts) -- shown so a two-garment line doesn't read to the
  // stylist as one. Optional because the removed /upload path built this shape
  // directly and pre-quantity orders have none.
  quantity?: number;
  fabric: string | null;
  color: string | null;
  size: string | null;
  measurements?: string | null;
  changes?: string[] | null;
  freeformNotes?: string | null;
  price: number;
  previewImage?: string; // uploaded reference photo (data URL) -- only ever present in the fallback path's raw request body, never persisted to the DB
};

// Everything below the garment name is customer-supplied free text (fabric,
// colour, size, the changes list, notes). It was being interpolated straight
// into an HTML email body, so a cart item could inject arbitrary markup --
// including a link -- into a mail we send from orders@shaklek.com. Escape
// every interpolated value.
function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendOrderNotificationEmail(
  items: NotifyOrderItem[],
  method: string,
  total: number,
  email: string,
): Promise<{ emailed: boolean }> {
  const itemLines = items
    .map((item, i) => {
      const qty = item.quantity && item.quantity > 1 ? ` x${item.quantity}` : "";
      const inc = includedWith(item.category).map((p) => ` + ${p.name}`).join("");
      const parts = [`${i + 1}. ${item.name}${inc}${qty} · ${item.fabric}, ${item.color}, size ${item.size}, AED ${item.price}${isSetPiece(item) ? " (set price)" : ""}`];
      if (item.measurements) parts.push(`   Measurements: ${item.measurements}`);
      // Same filter as the customer's copy: never the premium defaults she was
      // never offered (founder got "1 pocket" on the first real order, 2026-11-17).
      const chosen = chosenLabelsForName(item.name, item.category ?? undefined, item.changes, catalog, (c) => paramKeyFor(c));
      if (chosen.length) parts.push(`   Changes: ${chosen.join(", ")}`);
      if (item.freeformNotes) parts.push(`   Note: "${item.freeformNotes}"`);
      if (item.previewImage) parts.push(`   (reference photo attached)`);
      return parts.join("\n");
    })
    .join("\n");

  const notifyDiscount = discountLine(items, total);
  const summary = `New order (${items.length} ${items.length === 1 ? "item" : "items"}) from ${email}, AED ${total}${
    notifyDiscount > 0 ? ` (after -AED ${notifyDiscount.toFixed(2)} discount)` : ""
  } via ${method}\n${itemLines}`;

  // Reference photos arrive as base64 data URLs in the request body. Resend
  // caps a message at 40MB total; more to the point, an uncapped attachment
  // is a free way to make us buffer and forward arbitrary data. Anything
  // that isn't a plausible base64 image of sane size is dropped rather than
  // failing the whole notification.
  const MAX_ATTACHMENT_BASE64 = 4_000_000; // ~3MB decoded
  const attachments = items
    .filter((item) => item.previewImage)
    .map((item, i) => {
      const [header, data] = item.previewImage!.split(",");
      if (!data || !/^data:image\/(jpeg|jpg|png|webp);base64$/i.test(header)) return null;
      if (data.length > MAX_ATTACHMENT_BASE64) return null;
      return { filename: `reference-${i + 1}.jpg`, content: data };
    })
    .filter((a): a is { filename: string; content: string } => a !== null);

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Do NOT log `summary` -- it carries the customer's email address,
    // body measurements and free-text notes, and these lines land in
    // CloudWatch where they long outlive the order.
    console.error(
      `[orders] RESEND_API_KEY not set, order of ${items.length} item(s) NOT emailed. Details withheld (PII).`,
    );
    return { emailed: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Shaklek Orders <orders@shaklek.com>",
      to: "orders@shaklek.com",
      reply_to: email,
      subject: `New order, ${items.length} ${items.length === 1 ? "item" : "items"}`,
      text: summary,
      ...(attachments.length ? { attachments } : {}),
    }),
  });

  if (!res.ok) {
    // ⚠️ STATUS AND A PARSED CODE ONLY, NEVER res.text(). A Resend validation
    // error echoes the rejected address back, so logging the body puts a
    // customer's email in CloudWatch. Same pattern as
    // api/waitlist/route.ts. Security review, 2026-09-15.
    let code = "unknown";
    try {
      const parsed = JSON.parse(await res.text());
      code = String(parsed?.name ?? parsed?.code ?? "unknown").slice(0, 60);
    } catch {
      /* non-JSON body: the status alone is what we keep */
    }
    console.error(`[orders] Resend rejected the send: ${res.status} ${code}`);
    return { emailed: false };
  }

  return { emailed: true };
}

// Customer-facing confirmation -- separate from the stylist notification
// above, which goes to orders@shaklek.com. This is what a guest customer
// gets instead of any account/login: their order details plus an offer to
// sign up (same email = their past orders show up automatically once they
// do, since customers are matched by email, not a stored Clerk user id).

/**
 * The customer confirmation, as HTML and text. PURE: it sends nothing and
 * reads no environment.
 *
 * ⚠️ SPLIT OUT FROM THE SENDER ON PURPOSE, 2026-09-16. The production Resend
 * key is the only one this project has, and CLAUDE.md forbids test orders
 * against production, so the only honest way to look at this email is to
 * render it to a file and open it. That is impossible while the markup lives
 * inside a function whose next statement is a POST to Resend.
 *
 * scripts/preview-emails.mjs renders exactly this, so what is reviewed is what
 * ships rather than a copy that drifts.
 */
export function buildCustomerConfirmation(opts: {
  items: NotifyOrderItem[];
  total: number;
  email: string;
  appUrl: string;
  ref: string | null;
  // Virtual fitting link for this order (/measure/[id]?t=...), set when an
  // item is Tailored. Founder, 2026-11-13: fitting happens AFTER payment.
  fittingUrl?: string | null;
}): { html: string; text: string } {
  const { items, total, email, appUrl, ref, fittingUrl } = opts;
  // ⚠️ THROUGH buildEmail, NOT HAND-BUILT HTML. Until 2026-09-16 this function
  // carried its own <div> shell with its own font stack, its own greys and a
  // 480px width, while every waitlist email came out of lib/mail.ts looking
  // different. A customer who buys receives both, days apart, and they read as
  // two companies. Founder: "let's make the email confirmations and orders
  // look nice as well."
  //
  // ⚠️ PASS RAW STRINGS. buildEmail escapes every value itself. The local esc()
  // above is still used by sendOrderNotificationEmail, which is staff-facing
  // and still hand-built on purpose -- do not "tidy" that one into here, and do
  // not double-escape by wrapping these in esc() as the old code did.
  const rows: MailRow[] = items.map((item) => {
    // No fabric: linen is the only one (fabrics.ts), founder 2026-11-14.
    const size = item.size === "Tailored" ? "Tailored" : item.size ? `Size ${item.size}` : null;
    const spec = [item.color, size].filter(Boolean).join(" \u00b7 ");
    // Customer-facing: hide premium defaults never offered (see parameterSliders).
    const shown = chosenLabelsForName(item.name, item.category ?? undefined, item.changes, catalog, (c) => paramKeyFor(c));
    const changes = shown.length ? shown.join(", ") : "";
    return {
      name: `${item.name}${includedWith(item.category).map((p) => ` with matching ${p.name.toLowerCase()}`).join("")}${item.quantity && item.quantity > 1 ? ` \u00d7${item.quantity}` : ""}`,
      spec: [spec, changes].filter(Boolean).join(" \u00b7 ") || undefined,
      amount: isSetPiece(item) ? "Part of the set" : `AED ${item.price}`,
    };
  });

  // One line for the set(s): their pieces add up to it, and nothing is shown
  // as a reduction.
  const setPieces = items.filter(isSetPiece);
  const setCount = setPieces.reduce((n, i) => n + (i.quantity ?? 1), 0) / 2;
  const setTotal = setPieces.reduce((n, i) => n + i.price * (i.quantity ?? 1), 0);

  const discount = discountLine(items, total);

  const totals: { label: string; amount: string; strong?: boolean }[] = [];
  if (discount > 0) totals.push({ label: "Discount", amount: `\u2212AED ${discount.toFixed(2)}` });
  if (setCount > 0) {
    totals.push({
      label: setCount === 1 ? "The set" : `${setCount} sets`,
      amount: `AED ${setTotal}`,
    });
  }
  totals.push({ label: "Total", amount: `AED ${total}`, strong: true });


  const built = buildEmail({
    // ⚠️ TRANSACTIONAL, so no visible unsubscribe line. This is the receipt for
    // something she paid for thirty seconds ago; offering to unsubscribe her
    // from it makes no sense. The List-Unsubscribe header is for lists.
    kind: "transactional",
    // Without this the inbox preview is whatever text comes first, which here
    // is the order reference -- a row of characters that tells her nothing.
    preheader: `We will be in touch within 24 hours.`,
    heading: "Order confirmed",
    eyebrow: ref ? `Order reference ${ref}` : undefined,
    lines: [
      "Thank you.",
      ...(fittingUrl
        ? ["Your free fitting: our virtual fitting takes 2 minutes, or message us on WhatsApp (+971 50 476 6769) to book a home fitting in Dubai."]
        : []),
    ],
    rows,
    totals,
    // ⚠️ THE LEAD TIME AND THE CITY, BOTH HEDGED THE SAME WAY THEY ARE ON THE
    // SITE. "strive to" and "approximately" match the terms of sale, which call
    // this an estimate and not a guarantee, and delivery is UAE-wide since
    // 2026-11-01 (founder); only the measurement visit is Dubai-only.
    button: fittingUrl ? { label: "Start your virtual fitting", url: fittingUrl } : undefined,
    note: {
      lines: [
        "We will contact you within 24 hours to confirm your details. Ready in 10 working days from your fitting, or from confirmation for a standard size. Delivery is included.",
        `Sign up with ${email} and this order will already be there.`,
      ],
      button: { label: "Create an account", url: `${appUrl}/sign-up` },
    },
  });
  return { html: built.html, text: built.text };
}

export async function sendCustomerConfirmationEmail(
  items: NotifyOrderItem[],
  total: number,
  email: string,
  // ⚠️ THE CUSTOMER'S ONLY DURABLE COPY OF HER ORDER REFERENCE. Until
  // 2026-08-28 this email carried none, and neither did /order-confirmed or
  // /account -- so the staff dashboard and the tailor's document both quoted a
  // reference the customer had never been given, and any conversation about a
  // specific piece began by describing the garment.
  //
  // Optional so a caller without an id still SENDS the email rather than
  // throwing at the end of a paid checkout. Both real callers pass it.
  orderId?: string,
): Promise<{ emailed: boolean }> {
  const ref = orderId ? orderRef(orderId) : null;
  const apiKey = process.env.RESEND_API_KEY;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.shaklek.com";

  const tailored = items.some((i) => i.size === "Tailored");
  const token = orderId && tailored ? issueFittingToken(orderId) : ""; // fitting-only, see orderAccess.ts
  const fittingUrl = token ? `${appUrl.replace(/\/$/, "")}/measure/${orderId}?t=${token}` : null;
  const { html, text } = buildCustomerConfirmation({ items, total, email, appUrl, ref, fittingUrl });

  if (!apiKey) {
    // The address is deliberately NOT interpolated here. Its sibling
    // sendOrderNotificationEmail withholds it for exactly this reason: these
    // lines land in CloudWatch, which outlives the order. Flagged by the
    // security review 2026-08-30 as the one place the codebase broke its own
    // no-PII-in-logs rule.
    console.log("[orders] RESEND_API_KEY not set, customer confirmation not emailed. Address withheld (PII).");
    return { emailed: false };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Shaklek <orders@shaklek.com>",
      to: email,
      subject: "Your Shaklek order is confirmed",
      html,
      text,
    }),
  });

  if (!res.ok) {
    // ⚠️ STATUS AND A PARSED CODE ONLY, NEVER res.text(). A Resend validation
    // error echoes the rejected address back, so logging the body puts a
    // customer's email in CloudWatch. Same pattern as
    // api/waitlist/route.ts. Security review, 2026-09-15.
    let code = "unknown";
    try {
      const parsed = JSON.parse(await res.text());
      code = String(parsed?.name ?? parsed?.code ?? "unknown").slice(0, 60);
    } catch {
      /* non-JSON body: the status alone is what we keep */
    }
    console.error(`[orders] Resend rejected the send: ${res.status} ${code}`);
    return { emailed: false };
  }

  return { emailed: true };
}
