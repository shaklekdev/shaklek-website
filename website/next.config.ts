import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Every origin below was traced to a specific thing that breaks without it,
// so do not prune this list by eye:
//
//   'unsafe-inline' in script-src  Next emits inline hydration/bootstrap
//                                  scripts. Without it the pages render and
//                                  never hydrate -- the whole site is dead.
//                                  Removing it means nonces via proxy.ts,
//                                  which forces dynamic rendering on the
//                                  catalog. Deliberate trade-off, revisit.
//   clerk.shaklek.com              Clerk on PRODUCTION keys.
//   *.clerk.accounts.dev           Clerk on DEVELOPMENT keys -- which is
//                                  what production is running right now
//                                  (payment-auth-todo.md). Both are listed
//                                  so the production-instance swap cannot
//                                  silently break sign-in.
//   challenges.cloudflare.com      Clerk's Turnstile bot check on sign-up.
//   img.clerk.com                  Signed-in user avatars.
//   clerk-telemetry.com            clerk-js phones home; blocked = console
//                                  noise, but keep it quiet.
//   worker-src blob:               Clerk's session-refresh worker. Blocked =
//                                  users silently logged out mid-session.
//   fonts.googleapis/gstatic       The Reem Kufi logo face, layout.tsx:74.
//   data: / blob: in img-src       Uploaded reference-photo previews, which
//                                  are data URLs held client-side.
//
// Stripe needs NOTHING here: checkout is a full-page redirect to
// checkout.stripe.com, and CSP does not govern top-level navigation. If
// Stripe Elements is ever embedded, js.stripe.com needs script-src and
// frame-src at that point.
// Taken from Clerk's own default directive set
// (node_modules/@clerk/nextjs/dist/esm/server/content-security-policy.js),
// not guessed. Their defaults also allow `https:` and `http:` wholesale in
// script-src -- that is not copied here, since it would defeat the point.
const CLERK_HOSTS = "https://clerk.shaklek.com https://*.clerk.accounts.dev";
const CLERK_PROTECT = "https://*.protect.clerk.com";

// React uses eval() in development to reconstruct callstacks and power other
// debugging features. The CSP applies to `next dev` too, so without this the
// dev server logs "eval() is not supported in this environment" and those
// features silently stop working. Next's own CSP guide calls this out.
//
// Keyed off the config PHASE, not NODE_ENV. NODE_ENV was tried first and
// leaked 'unsafe-eval' into the production header -- it is not reliably
// "production" at the moment this module is evaluated, and a security header
// must not depend on something that loose.
// Meta Pixel hosts. Named as constants so the CSP reads as a list of vendors
// rather than a wall of URLs, and so switching advertising off later means
// deleting three references instead of hunting through directives.
//
// connect.facebook.net serves fbevents.js; www.facebook.com receives the
// event beacons and serves the <noscript> tracking pixel. These are the only
// two hosts the pixel needs -- Meta's docs list no others for a standard
// browser-side install.
//
// Added ahead of the pixel being switched on, because the pixel fails SILENTLY
// against a CSP that blocks it: the script 404s in the console, no events are
// sent, and the ad account simply reports zero conversions with nothing
// obviously broken. That is a very expensive thing to debug mid-campaign.
const META_SCRIPT = "https://connect.facebook.net";
const META_ENDPOINT = "https://www.facebook.com";

// Google Ads conversion tag (components/GoogleAdsTag.tsx), added 2026-12-06.
// Hosts copied from Google's own CSP guide
// (developers.google.com/tag-platform/security/guides/csp, "Google Ads"
// section), read the same day. www.google.ae is the UAE country domain: CSP
// cannot wildcard a TLD, so each one must be listed. Like the Meta hosts, they
// are allowed ahead of the tag being switched on, because a blocked tag fails
// silently and reports zero conversions. NOTE: googleapis.com is still NOT
// allowed (see connect-src below) -- none of these is that host.
const GOOGLE_ADS_SCRIPT = "https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com";
const GOOGLE_ADS_ENDPOINTS = "https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://www.google.com https://www.google.ae";

const buildCsp = (isDev: boolean) => [
  "default-src 'self'",
  // 'wasm-unsafe-eval' (2026-11-13): online fitting runs a pose model as
  // WebAssembly IN THE BROWSER so body photos never leave the phone. It
  // allows compiling WASM only -- not eval() of JS strings. The engine and the
  // model are self-hosted under /fitting/, so no new origin is trusted.
  // ⚠️ The engine also tries to POST usage counters to odml.pa.googleapis.com
  // and cannot be switched off; connect-src below BLOCKS it (security review
  // 2026-11-13: counters only, no image data, but still a third party). Never
  // add googleapis.com to connect-src.
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ""} ${CLERK_HOSTS} ${CLERK_PROTECT} https://challenges.cloudflare.com ${META_SCRIPT} ${GOOGLE_ADS_SCRIPT}`,
  `connect-src 'self' ${CLERK_HOSTS} ${CLERK_PROTECT} https://clerk-telemetry.com https://*.clerk-telemetry.com https://img.clerk.com ${META_ENDPOINT} ${GOOGLE_ADS_ENDPOINTS} https://ad.doubleclick.net`,
  `img-src 'self' data: blob: https://img.clerk.com ${META_ENDPOINT} ${GOOGLE_ADS_ENDPOINTS}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "worker-src 'self' blob:",
  // ⚠️ META_ENDPOINT here AND in form-action (2026-12-30): outside in-app
  // browsers, fbevents.js sends each event as a FORM POST to
  // www.facebook.com/tr/ through a hidden iframe, not as an image. Both
  // directives blocked it, so every Safari/Chrome visit was invisible to Meta
  // while Instagram's in-app browser (image GET) looked healthy.
  `frame-src 'self' ${CLERK_PROTECT} https://challenges.cloudflare.com https://www.googletagmanager.com ${META_ENDPOINT}/tr/`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  // Exact path, not the host (same in frame-src): only the pixel endpoint.
  `form-action 'self' ${META_ENDPOINT}/tr/`,
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const buildConfig = (isDev: boolean): NextConfig => ({
  // pdfkit reads its font .afm files relative to its own package dir at
  // runtime -- bundling it silently breaks that lookup (ENOENT on
  // Helvetica.afm). Keeping it external preserves the real node_modules
  // path instead.
  serverExternalPackages: ["pdfkit"],
  images: {
    // 75 is the default and what the catalog photography uses. 55 is for the
    // homepage hero only: it sits under a bg-white/55 wash and is already
    // upscaled (source is 1584px wide, a DPR2 desktop asks for ~2551), so
    // detail there is not recoverable and not worth 20kb. Next 16 rejects any
    // quality not declared here.
    qualities: [55, 75],
    // SLOW IMAGES (founder 2026-11-21). Measured on prod: the optimizer already
    // serves WebP at 15-22 KB, but every first request is a CloudFront MISS
    // costing 0.4-1.4 s, because (a) the default config makes ~15 width
    // variants per photo, each its own cache entry, while catalog sources are
    // only ~670-850 px wide, so everything above ~1080 is the same pixels
    // re-encoded, and (b) the default 4 h TTL throws them all away.
    // A long TTL is safe ONLY because changing an image's content means
    // changing its filename (CLAUDE.md §6, Trap 2). Keep that rule.
    deviceSizes: [640, 828, 1080, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400, // 31 days
  },

  // Framework disclosure. Off by default here rather than left on.
  poweredByHeader: false,

  // Technical flats are internal (website/internal/flats, NOT public/). Ship them
  // to the server for the staff-only spec sheet, which reads them from disk.
  outputFileTracingIncludes: {
    "/api/dashboard/orders/[id]/spec-sheet": ["./internal/flats/**/*"],
  },

  // ⚠️ A DELETED ARTICLE STILL HAS INBOUND LINKS AND AN INDEX ENTRY.
  //
  // /blog/natural-fabrics-better-for-your-body was removed on 2026-09-13, not
  // rewritten: its title, its slug and its whole spine were a health claim we
  // are not allowed to make (eczema, heat rash, formaldehyde finishes, azo
  // dyes, microplastics). See the journal review in that day's commit.
  //
  // It had been indexed for eight days, so deleting the file alone leaves a 404
  // for anyone arriving from a search result. A 301 hands that traffic, and the
  // small amount of ranking the URL earned, to the article that covers the same
  // ground WITHOUT the health claim: fabric choice in the heat.
  //
  // 301 rather than 410 deliberately. 410 tells Google the content is gone for
  // good, which is true of the claim but wasteful of the link. The destination
  // genuinely answers what somebody clicking that title wanted.
  //
  // ⚠️ NEVER REDIRECT A DELETED ARTICLE TO A PAGE THAT DOES NOT ANSWER IT. A
  // catch-all to /blog or to the homepage is treated as a soft 404 by Google
  // and is a worse experience than the 404 it replaces.
  async redirects() {
    return [
      // One screen to pay (founder 2026-11-23): email + Pay live on /cart.
      // Stripe's cancel_url and any old link still say /checkout. Not
      // permanent, in case the separate page ever comes back.
      { source: "/checkout", destination: "/cart", permanent: false },
      {
        source: "/blog/natural-fabrics-better-for-your-body",
        destination: "/blog/what-to-wear-dubai-summer-fabric",
        permanent: true,
      },
      // The PRINTED business card's QR encodes https://www.shaklek.com/?c=card
      // (scripts/brand/generate-packaging-artwork.mjs, CARD_URL). 100 cards
      // are already handed out, so the code cannot change -- the redirect can.
      // Founder 2026-11-21: a scan goes to Instagram, not the site.
      // NOT permanent: a 308 is cached by phones forever, and she may want the
      // card to point somewhere else later.
      {
        source: "/",
        has: [{ type: "query", key: "c", value: "card" }],
        destination: "https://www.instagram.com/shaklek.uae/",
        permanent: false,
      },
    ];
  },

  // The site shipped with none of these. It takes card payments, so HSTS and
  // a Referrer-Policy are not optional -- order ids travel in the query
  // string of /order-confirmed, and the browser default would leak them in
  // the Referer header of any cross-origin request the page makes.
  //
  async headers() {
    // ⚠️ NON-PRODUCTION BRANCHES MUST NOT BE INDEXED, AND `robots.txt` ALONE IS
    // ADVISORY. Staging serves the whole storefront on a public URL with test
    // Stripe keys, so a customer who found it in a search result would be handed
    // a checkout that cannot take a real card. `src/app/robots.ts` already
    // returns `Disallow: /` there; this header is the second layer, because
    // robots.txt asks a crawler not to crawl and does not stop a linked URL
    // being indexed.
    //
    // Amplify sets AWS_BRANCH in every build, and this file is evaluated at
    // BUILD time, so no new variable and no build-spec allowlist entry is
    // needed -- the same reasoning as robots.ts.
    //
    // ⚠️ THE DEFAULT IS DELIBERATELY "PRODUCTION". An unset AWS_BRANCH (local
    // `next build`, or Amplify ever renaming the variable) must fall through to
    // NOT setting noindex. Getting this backwards would de-index the live
    // storefront, which is far worse than the leak it closes.
    const isProductionBranch = (process.env.AWS_BRANCH ?? "main") === "main";

    return [
      ...(isProductionBranch
        ? []
        : [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]),
      {
        source: "/:path*",
        headers: [
          {
            // 2 years + preload. Only safe because every shaklek.com host is
            // already HTTPS-only behind CloudFront.
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: buildCsp(isDev) },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        ],
      },
      {
        // Order data, account data and the staff dashboard must never sit in
        // a shared CloudFront cache or a browser back-forward cache.
        // /api/stock is excluded: it is public, holds no personal data, and sets
        // its own short CDN cache so traffic cannot queue on the DB (audit L1).
        source: "/api/:path((?!stock$).*)",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, private" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        // Virtual fitting link carries the order id and a fitting token.
        source: "/measure/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, private" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/order-confirmed",
        headers: [
          { key: "Cache-Control", value: "no-store, private" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          // Stronger than the site default: keeps the order id and its access
          // token out of the Referer header entirely.
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
});

export default (phase: string): NextConfig => buildConfig(phase === PHASE_DEVELOPMENT_SERVER);
