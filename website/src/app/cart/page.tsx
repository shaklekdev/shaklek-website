"use client";

import Link from "next/link";
import { customerChosenLabels, paramKeyFor } from "@/data/parameterSliders";
import { catalog } from "@/data/catalog";
import { fitNoteLabel, resolveFitNotes } from "@/data/fitNotes";
import Header from "@/components/Header";
import { useCart } from "@/lib/CartContext";
import { cartThumbnail } from "@/lib/cartThumbnail";
import { MAX_QUANTITY_PER_ITEM } from "@/lib/pricing";
import { CART_INCLUDED_LINE } from "@/data/included";
import CheckoutForm from "@/components/CheckoutForm";
import { SET_OFFER_ON, inSetOffer, setPriceFor, setSide, setUnitPrice } from "@/data/sets";
import IncludedInPrice from "@/components/IncludedInPrice";

/** The slider set a cart line's product uses. The line stores a slug, so the
 *  catalogue item is recoverable; without this the labels are filtered against
 *  the CATEGORY's sliders and a product with its own set (the Jacket Abaya)
 *  would have its choices silently dropped from the order summary. Falls back
 *  to the stored category if the slug is not in the catalogue any more. */
function paramKeyForLine(line: { slug: string; category: string }): string {
  const found = catalog.find((c) => c.slug === line.slug);
  return found ? paramKeyFor(found) : line.category;
}

export default function CartPage() {
  const { items, removeItem, setQuantity, total, setUnits } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col bg-bg">
        <Header />
        <div className="mx-auto w-full max-w-md flex-1 px-6 py-20 text-center">
          <h1 className="text-[26px] text-text">Your cart is empty</h1>
          <Link
            href="/catalog"
            className="mt-8 inline-block rounded-full bg-accent px-8 py-3.5 text-sm text-white transition-opacity hover:opacity-90"
          >
            Browse catalogue
          </Link>
        </div>
      </div>
    );
  }

  const thumbnails = Object.fromEntries(items.map((item) => [item.id, cartThumbnail(item)]));
  const anyInSet = setUnits.some((u) => u > 0);
  // Each set is one top + one trousers, so half the set units is the set count.
  const setsInCart = setUnits.reduce((a, u) => a + u, 0) / 2;
  const setsTotal = items.reduce((sum, i, n) => sum + setUnitPrice(i.price) * setUnits[n], 0);
  // The set nudge (mix and match): a top or trousers left over without a
  // partner. Shows the side that is missing; only while the offer is on.
  // Dress + abaya: the leftover piece's own fixed partner, by name.
  const leftover = items.find((i, n) => inSetOffer(i.slug) && i.quantity > setUnits[n]);
  const nudgePrice = SET_OFFER_ON && leftover ? setPriceFor(leftover.slug) : null;
  const missingSide = nudgePrice
    ? nudgePrice.partnerName
      ? `the ${nudgePrice.partnerName}`
      : `any ${setSide(leftover!.slug) === "top" ? "trousers" : "top"}`
    : null;

  return (
    <div className="flex flex-1 flex-col bg-bg">
      <Header />
      <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">
        <h1 className="text-[26px] text-text">Your cart</h1>

        <div className="mt-8 space-y-4">
          {items.map((item, n) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-shaklek-sm border border-border bg-surface p-4"
            >
              {/* The blank square here used to be the first thing a customer
                  saw after committing to a design. cartThumbnail resolves the
                  exact combination photo they were looking at. */}
              {thumbnails[item.id] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={thumbnails[item.id]}
                  alt={`${item.name} in ${item.color}`}
                  className="h-20 w-16 shrink-0 rounded-shaklek-xs object-cover"
                />
              ) : (
                <div
                  className="h-20 w-16 shrink-0 rounded-shaklek-xs"
                  style={{
                    background: `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})`,
                  }}
                  aria-hidden
                />
              )}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-medium text-text">{item.name}</p>
                  <div className="text-right">
                    {/* Units in a set are NOT priced per piece here: a 549 shirt
                        shown at 412 reads as an advertised reduction (DET
                        special-offer permit). They are counted once, in the
                        set row above the total, at the set's own price. */}
                    {item.quantity > setUnits[n] && (
                      <p className="font-display text-lg text-text whitespace-nowrap">
                        AED {item.price * (item.quantity - setUnits[n])}
                      </p>
                    )}
                    {setUnits[n] > 0 && (
                      <p className="text-[12px] text-accent whitespace-nowrap">
                        {item.quantity > setUnits[n] ? `+ ${setUnits[n]} in the set` : "Part of the set"}
                      </p>
                    )}
                    {item.quantity - setUnits[n] > 1 && (
                      <p className="text-[11px] text-text-3 whitespace-nowrap">
                        AED {item.price} each
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-1 text-xs text-text-2">
                  {item.color} ·{" "}
                  {/* "Size Tailored" read as a size called Tailored -- founder review 2026-11-11. */}
                  {item.size === "Tailored" ? "Tailored" : `Size ${item.size}`}
                </p>
                {/* What "Tailored" means, before paying (shaklek-ui 2026-11-14:
                    a buyer outside Dubai did not know how she would be measured). */}
                {/* "Free fitting after payment" REMOVED, founder 2026-11-23: a
                    condition at the cart; checkout step 1 says it as a gift. */}
                {customerChosenLabels(paramKeyForLine(item), item.changes).length > 0 && (
                  <p className="mt-1 text-xs text-text-2">
                    {customerChosenLabels(paramKeyForLine(item), item.changes).join(", ")}
                  </p>
                )}
                {/* Read back what she told us about her usual size. Without
                    this the answers vanish between the design page and the
                    till, which reads as "it did not save" -- and this is the
                    one part of the order the customer cannot see on the
                    garment before it is made. */}
                {resolveFitNotes(item.category, item.fitNotes, item.slug).length > 0 && (
                  <p className="mt-1 text-xs text-text-3">
                    Usually:{" "}
                    {resolveFitNotes(item.category, item.fitNotes, item.slug)
                      .map((id) => fitNoteLabel(item.category, id)?.toLowerCase())
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                )}
                {/* Adding to the cart used to be a one-way door -- changing a
                    colour you'd just picked meant rebuilding the whole
                    garment. The design page restores this line from its id
                    and saves over it rather than adding a second one. */}
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-xs text-text-3">Quantity</span>
                  <div className="flex items-center rounded-full border border-border-strong">
                    <button
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label={`Fewer ${item.name}`}
                      // h-11 w-11: 44px tap targets -- founder review 2026-11-11
                      className="h-11 w-11 rounded-full text-sm text-text-2 transition-colors hover:text-text disabled:opacity-30"
                    >
                      −
                    </button>
                    <span aria-live="polite" className="min-w-6 text-center text-sm text-text">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= MAX_QUANTITY_PER_ITEM}
                      aria-label={`More ${item.name}`}
                      className="h-11 w-11 rounded-full text-sm text-text-2 transition-colors hover:text-text disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* gap-6 + before:-inset hit areas give Edit and Remove 44px tap
                    targets that touch but never overlap -- founder review 2026-11-11 */}
                <div className="mt-2 flex gap-6">
                  {/* Kept after /upload was removed on 2026-09-12. Slugless
                      lines can no longer be created and readStoredCart drops
                      any that were stored, so this is now always true -- but a
                      guard that stops a link 404ing costs nothing and the next
                      slugless thing would find it already here. */}
                  {item.slug && (
                    <Link
                      href={`/design/${item.slug}?edit=${item.id}`}
                      className="relative text-xs text-text-2 underline before:absolute before:-inset-x-3 before:-inset-y-3.5 before:content-[''] hover:text-text"
                    >
                      Edit
                    </Link>
                  )}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="relative text-xs text-text-3 underline before:absolute before:-inset-x-3 before:-inset-y-3.5 before:content-[''] hover:text-text-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SET NUDGE, founder 2026-12-02. Switched off with the set offer
            (src/data/sets.ts). Wording by shaklek-marketing,
            2026-12-02. */}
        {missingSide && nudgePrice && (
          <Link
            href={nudgePrice.partner ? `/design/${nudgePrice.partner}` : "/catalog"}
            className="mt-4 block rounded-shaklek-sm border border-accent bg-surface-2 px-4 py-3 text-sm text-text hover:bg-surface"
          >
            Add {missingSide} to make it a set: AED {nudgePrice.from ? "from " : ""}
            {nudgePrice.aed.toLocaleString("en-US")} for both pieces.{" "}
            <span className="underline underline-offset-2">{nudgePrice.partner ? "See it" : "See the collection"}</span>
          </Link>
        )}

        {/* THE SET ROW: every set in the cart, at the set's own price. */}
        {setsInCart > 0 && (
          <div className="mt-4 flex items-center justify-between rounded-shaklek-sm border border-border bg-surface p-4">
            <p className="text-[15px] font-medium text-text">
              {setsInCart === 1 ? "The set" : `${setsInCart} sets`}{" "}
              <span className="text-xs font-normal text-text-2">two pieces each</span>
            </p>
            <p className="font-display text-lg text-text whitespace-nowrap">AED {setsTotal.toLocaleString("en-US")}</p>
          </div>
        )}

        {/* Stacked below 640px: at 390px the total and two buttons shared one row
            and both wrapped mid-word -- founder review 2026-11-11. */}
        <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-text-3">Total</p>
            <p className="font-display text-2xl text-text whitespace-nowrap">AED {total}</p>
            {/* Right under the total, founder 2026-11-23: the price is the whole price. */}
            <p className="mt-1 text-xs leading-relaxed text-text-2">{CART_INCLUDED_LINE}</p>
          </div>
        </div>
        {/* ONE SCREEN TO PAY, founder 2026-11-23 (conversion audit): the email
            and Pay sit here; /checkout only asked for the email and now
            redirects to /cart (next.config.ts). Stripe's cancel_url still says
            /checkout and lands here through that redirect. */}
        <div className="mt-6">
          <CheckoutForm total={total} setPriceApplied={anyInSet} />
        </div>
        {/* Founder 2026-11-23: no pre-order link (the @shaklek username route
            does not open a chat, and wa.me/<number> shows her number). WE
            message HER: Stripe collects her phone (api/orders,
            phone_number_collection). Her wording. */}
        <p className="mt-1 flex items-center justify-center gap-2 text-sm text-text-2">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#25D366]" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
          Once you order, we get in touch on WhatsApp.
        </p>
        <p className="text-center">
          <Link
            href="/catalog"
            className="inline-flex min-h-11 items-center text-sm text-text-2 underline underline-offset-2 hover:text-text"
          >
            Add another piece
          </Link>
        </p>
        <IncludedInPrice variant="steps" sizeMode={items.some((i) => i.size === "Tailored") ? "tailored" : "standard"} />
      </div>
    </div>
  );
}
