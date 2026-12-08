import { SITE } from '../config/site';

/**
 * Per-page SEO tags.
 * React 19 automatically moves <title>, <meta> and <link> into the <head>,
 * so no extra library is needed.
 *
 * `jsonLd` is optional structured data (schema.org) for rich Google results.
 */
export default function Seo({ title, description, path = '/', image = '/og-image.jpg', jsonLd }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | Luxury Perfumes & Fine Fragrances`;
  const url = `${SITE.url}${path}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE.url}${image}`} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </>
  );
}
