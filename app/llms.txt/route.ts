import { PAGES } from "@/lib/pages";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org) : résumé du site et liens vers ses pages en Markdown.
export function GET() {
  const u = (p: string) => SITE.url + p;
  const body = `# ${SITE.nom}

> Groupe ivoirien de services et solutions multiples basé à Abidjan (Côte d'Ivoire). Pôles phares d'entretien : Tapis Clean (lavage de tapis, moquettes, salons, matelas ; 10 000 FCFA, ramassage et livraison gratuits), AG Nettoyage (bureaux, domiciles, vitres, contrats d'entretien) et Fin de chantier (nettoyage après travaux). Devis gratuit, ouvert 7j/7.

Le site est en français. Chaque page existe en Markdown (ajouter \`.md\`, ou envoyer \`Accept: text/markdown\`). Contact : ${SITE.email}.

## Pages

${PAGES.map((p) => `- [${p.title}](${u(p.md)}): ${p.summary}`).join("\n")}

## Outils pour agents

- [Serveur MCP](${u("/mcp/")}): outils get_contact_info, list_services et prepare_quote_request (MCP Streamable HTTP, sans authentification).
- [Carte du serveur MCP](${u("/.well-known/mcp/server-card.json")}): description du serveur MCP.
- Les pages du site exposent les mêmes outils en WebMCP (navigator.modelContext), et le formulaire de devis est annoté (toolname="request_quote").

## Optional

- [Plan du site](${u("/sitemap.xml")})
- [Facebook ALPES Group](${SITE.facebook.groupe})
- [Facebook Tapis Clean](${SITE.facebook.tapis})
- [Facebook AG Nettoyage](${SITE.facebook.ag})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
