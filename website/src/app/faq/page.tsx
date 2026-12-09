import LegalPage from "@/components/LegalPage";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BASE_PRICE_BY_CATEGORY, catalog } from "@/data/catalog";

export const metadata: Metadata = pageMetadata({
  title: "Questions",
  description:
    "How made-to-order works at Shaklek: sizing, delivery times, alterations, fabrics and prices.",
  path: "/faq",
});

// Every answer here is one a stylist would otherwise have to give by hand, one
// customer at a time. Prices are read from catalog.ts rather than typed, so
// this page cannot drift out of date the way the old "AED 390" copy did.
const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "What does made-to-order actually mean?",
    a: (
      <>
        Your piece is cut for you, to your measurements.
      </>
    ),
  },
  {
    q: "How long does it take?",
    a: (
      <>
        {/* ⚠️ CONSERVATIVE ON PURPOSE, founder 2026-11-05: "make it
            conservative and show we put a lot of work, this is not fast
            fashion". Was "approximately 10 working days", then "about 3
            weeks". Founder 2026-11-20: 10 working days. The clock starts when
            her details are final, which for Tailored is the fitting (terms,
            Delivery). */}
        {/* Founder 2026-11-23: one plain number; the counting rule lives in
            legal/terms. */}
        10 working days, delivered to your door anywhere in the UAE, included.
      </>
    ),
  },
  {
    // ⚠️ ONE QUESTION, NOT THREE. Founder, 2026-11-05 full site pass: "Do I
    // have to know my measurements?", "Can you take my measurements for me?"
    // and "Can I send you my own measurements instead?" had converged on the
    // same answer (we contact you after the order / WhatsApp / or a standard
    // size) once the at-home visit left the site, so they were merged here.
    // Every true fact survives: standard size XS to XXL at the same price, the
    // size guide link, and the sequence SHE ORDERS, THEN WE CONTACT HER on
    // WhatsApp and take the measurements before anything is cut. No visit, no
    // "free", no city, no booking implied -- the visit comes back only when
    // she defines slots (OPEN.md measuring-slots).
    //
    // ⚠️ WHATSAPP OR THE ORDER NOTES, NEVER A FORM. Founder, 2026-09-14: "I'm
    // NOT MAKING A CUSTOMER PUT 17 MEASUREMENTS THERE." Both mechanics named
    // here are real today: DetailField is the notes box on the design page and
    // a stylist reads every order.
    //
    // ⚠️ THIS ANSWER IS ALSO WHY /size-guide SURVIVES THE NAV. "Size custom"
    // left the header on 2026-09-16; this is the link that takes somebody
    // there for a reason, so if this answer is ever cut, check the page is
    // still reachable before cutting it.
    q: "Do I have to know my measurements?",
    a: (
      <>
        No. Choose Tailored and we arrange a free fitting after you order: at
        home in Dubai, or virtual from your phone. Or pick a standard size, XS to XXL, same price. See the{" "}
        <Link href="/size-guide" className="underline">
          size guide
        </Link>
        .
      </>
    ),
  },
  {
    q: "What is the Fit guarantee?",
    a: (
      <>
        {/* ⚠️ AN ALTERATION, NOT A REMAKE. Founder, 2026-11-05: "we can't open
            everything, so it has to be like touching, not full remake, make it
            clear." Remake/refund survives ONLY for faulty or wrong items. */}
        {/* Founder 2026-11-23: name it, own it, no process. The remedies
            (alteration, then full refund) are in legal/terms. */}
        Your perfect fit is our responsibility, standard size or Tailored.
        Message us within 10 days of delivery and we take care of it.
      </>
    ),
  },
  {
    q: "Can I return a piece if I change my mind?",
    a: (
      <>
        {/* ⚠️ NEGATIVE-LANGUAGE PASS, founder 2026-11-05: "no negative
            language on the website". Was "cannot be restocked, so we do not
            offer cash refunds once it has been made. If the fit is wrong...".
            Same policy, said as what we do: refunds are for faulty or wrong
            items, fit is the alteration. The binding wording stays in
            legal/terms. */}
        Each piece is made for you, so it isn&apos;t returnable for a change of mind. Faulty or wrong pieces are remade or
        refunded in full within 14 days. See the{" "}
        <Link href="/legal/terms#returns" className="underline">
          terms
        </Link>
        .
      </>
    ),
  },
  {
    q: "What fabrics do you use?",
    a: (
      <>
        100% natural linen. It breathes in Gulf heat and softens with every
        wear.{" "}
        <Link href="/blog/what-to-wear-dubai-summer-fabric" className="underline">
          Read more
        </Link>
        .
      </>
    ),
  },
  {
    q: "How much does it cost?",
    a: (
      <>
        One fixed price per category, whatever your size: shirts AED{" "}
        {BASE_PRICE_BY_CATEGORY.Shirt},
        {/* Only while the Zip Overshirt is on sale (hidden 2026-12-09, catalog.ts HIDDEN_SLUGS). */}
        {catalog.some((c) => c.slug === "zip-overshirt")
          ? ` the Zip Overshirt AED ${catalog.find((c) => c.slug === "zip-overshirt")?.price},`
          : null}{" "}
        trousers AED{" "}
        {BASE_PRICE_BY_CATEGORY.Pants},
        {/* The one skirt (2026-12-09); derived, so the FAQ cannot drift from catalog.ts. */}
        {catalog.some((c) => c.slug === "zip-skirt")
          ? ` the Zip Skirt AED ${catalog.find((c) => c.slug === "zip-skirt")?.price},`
          : null}{" "}
        dresses AED{" "}
        {BASE_PRICE_BY_CATEGORY.Dress}, abayas AED{" "}
        {BASE_PRICE_BY_CATEGORY.Abaya} with matching shayla. Every option
        included.
      </>
    ),
  },
  {
    q: "Can I ask for a change that isn't one of the options?",
    a: (
      <>
        {/* ⚠️ NEGATIVE-LANGUAGE PASS, founder 2026-11-05. Was "...so the
            answer is sometimes no, but you will always be told before you are
            charged for something we cannot make." Payment is taken at checkout
            and the stylist confirms afterwards, so "before you are charged" was
            also untrue. What is true: a stylist goes through the request with
            her before the piece is made; the terms cover a full refund if an order
            is declined before production. */}
        Write it under &ldquo;Any special request?&rdquo; when you customise. We
        confirm it with you before your piece is made.
      </>
    ),
  },
  {
    q: "How do I reach you?",
    a: (
      <>
        Write to{" "}
        <a href="mailto:hello@shaklek.com" className="underline">
          hello@shaklek.com
        </a>
        .
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <LegalPage title="Questions">
      {FAQS.map(({ q, a }) => (
        <div key={q}>
          <h2 className="pt-2 text-base font-medium text-text">{q}</h2>
          <p className="mt-2">{a}</p>
        </div>
      ))}
    </LegalPage>
  );
}
