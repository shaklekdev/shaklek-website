import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import { NOINDEX, pageMetadata } from "@/lib/seo";

// THE FIT GUIDES, founder 2026-12-20/23. Reached from the "Comment FIT"
// automatic reply on the December ads: Meta's comment-to-message sends one
// image or video and never a PDF, so the message links here instead. Landing
// on our own site also means the visit is measured (pixel) and can be
// retargeted, which a PDF in a DM never is.
//
// Content is the approved guide pages exactly as built in
// planning/marketing/fit-guide-{pants,tops}-2026-12 (trousers = guide-copy-v4, tops = guide-copy-v6, corrected 2026-12-23 after a stylist audit;
// the 6-page version is an older draft). Headings are the guides' own titles.
// If a guide is rebuilt, re-export here under a NEW filename (CloudFront caches
// /_next/image by URL -- CLAUDE.md §6 Trap 2).
//
// NOINDEX for now: the guide text lives inside images, so a search result would
// be a page Google cannot read. Make it indexable only with real text.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Fit guide",
    description: "Which trousers and tops fit your shape best.",
    path: "/fit-guide",
  }),
  ...NOINDEX,
};

// Pages are cropped from the guide PNGs: the guide's own logo (the site header
// already carries it), the "1 / 3 · shaklek.com" page footer and the empty space
// above it are removed (founder 2026-12-23: two logos "doesn't seem clean").
// Heights are the cropped heights at 1080 wide.
const GUIDES = [
  { id: "trousers", title: "Which trousers fit your shape best?", pdf: "/guides/shaklek-fit-guide-trousers-v3.pdf", alt: "Trousers fit guide", heights: [1052, 1667, 1696] },
  { id: "tops", title: "Which tops fit your shape best?", pdf: "/guides/shaklek-fit-guide-tops-v3.pdf", alt: "Tops fit guide", heights: [1123, 1697, 1669] },
] as const;

export default function FitGuidePage() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-md px-4 pt-6 pb-16">
        <h1 className="sr-only">Fit guide</h1>
        <nav aria-label="Guides" className="flex justify-center gap-6 text-sm">
          {GUIDES.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
              {g.id === "trousers" ? "Trousers" : "Tops"}
            </a>
          ))}
        </nav>
        {GUIDES.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-28 pt-6">
            {/* The title is already the first line of the guide image; sr-only avoids printing it twice. */}
            <h2 className="sr-only">{g.title}</h2>
            <div className="flex flex-col gap-6">
              {g.heights.map((h, n) => n + 1).map((i) => (
                <Image
                  key={i}
                  src={`/guides/fit-guide-${g.id}-${i}-v6.jpg`}
                  alt={`${g.alt}, page ${i} of 3`}
                  width={1080}
                  height={g.heights[i - 1]}
                  sizes="(max-width: 448px) 100vw, 448px"
                  className="h-auto w-full"
                  priority={g.id === "trousers" && i === 1}
                />
              ))}
            </div>
            <p className="mt-4 text-center text-sm">
              <a href={g.pdf} download className="inline-flex min-h-11 items-center underline underline-offset-4">
                Download the PDF
              </a>
            </p>
          </section>
        ))}
      </main>
    </>
  );
}
