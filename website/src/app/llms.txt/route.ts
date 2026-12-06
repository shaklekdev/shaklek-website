import { catalog } from "@/data/catalog";
import { colors } from "@/data/colors";
import { articlesByDate } from "@/data/blog";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

/**
 * /llms.txt -- a plain-text map of the site for AI assistants (llmstxt.org).
 *
 * Added 2026-12-06 with the SEO/AI-visibility audit. Like the Meta feed, every
 * product, price, colour and article is DERIVED from the data files, so it
 * cannot go stale. Do not add a delivery time, a promotion or any claim that is
 * not already computed elsewhere: this file is read by machines that repeat it.
 */

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  const products = catalog
    .map((i) => `- [${i.name}](${SITE_URL}/design/${i.slug}): ${i.descriptor}. From AED ${i.price}.`)
    .join("\n");
  const articles = articlesByDate
    .map((a) => `- [${a.title}](${SITE_URL}/blog/${a.slug})`)
    .join("\n");

  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION} Made-to-order women's clothing based in the UAE. Delivery is included in the price anywhere in the UAE.

Colours: ${colors.map((c) => c.name).join(", ")}. Every piece is customisable (colour, cut, length) and made to the customer's measurements.

## Products

${products}

## Help

- [Size guide](${SITE_URL}/size-guide)
- [Questions](${SITE_URL}/faq)
- [Delivery](${SITE_URL}/shipping)
- [Terms, returns and alterations](${SITE_URL}/legal/terms)
- [Our story](${SITE_URL}/our-story)

## Journal

${articles}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
