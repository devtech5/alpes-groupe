import { ldJson } from "@/lib/schema";

/** Données structurées schema.org de la page. */
export function JsonLd({ graph }: { graph: unknown[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(graph) }} />;
}
