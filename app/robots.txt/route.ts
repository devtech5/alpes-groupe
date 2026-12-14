import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// Content-Signal (https://contentsignals.org) : recherche et réponses des IA autorisées,
// entraînement de modèles non autorisé. Modifier la ligne ci-dessous pour changer ce choix.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no";

export function GET() {
  const body = `User-agent: *
Content-Signal: ${CONTENT_SIGNAL}
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
