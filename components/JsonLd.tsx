// A page's description for search engines (lib/jsonld.ts). Nothing on screen.
import { toJsonLd } from '@/lib/jsonld';

export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}
