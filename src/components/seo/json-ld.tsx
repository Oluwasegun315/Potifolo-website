import { serializeJsonLd } from "@/lib/seo";

/** Server-rendered structured data for search engines and AI answer engines. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
