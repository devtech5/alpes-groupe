/* ==========================================================================
   ALPES GROUP — Serveur MCP minimal (transport Streamable HTTP, sans état)
   Répond aux requêtes JSON-RPC envoyées en POST sur /mcp.
   ========================================================================== */

import { TOOLS } from "@/lib/agent";
import { SITE } from "@/lib/site";

const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];

export const MCP = {
  protocolVersion: VERSIONS[0],
  serverInfo: { name: "com.alpes-groupe/site", title: `${SITE.nom} — devis et informations`, version: "1.0.0", websiteUrl: SITE.url },
  description: `Informations et demandes de devis pour ${SITE.nom} (Abidjan) : lavage de tapis (Tapis Clean), nettoyage professionnel (AG Nettoyage), nettoyage après travaux (Fin de chantier).`,
  capabilities: { tools: { listChanged: false } },
  instructions:
    "Utilisez list_services pour connaître les prestations et tarifs, get_contact_info pour les coordonnées, et prepare_quote_request pour préparer une demande de devis : elle renvoie des liens WhatsApp et e-mail que la personne doit ouvrir pour confirmer l'envoi. Réponses en français.",
};

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

const ok = (id: Rpc["id"], result: unknown) => ({ jsonrpc: "2.0", id, result });
const fail = (id: Rpc["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

/** Traite un message JSON-RPC ; renvoie undefined pour une notification. */
export function handleRpc(msg: Rpc) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return fail(msg?.id, -32600, "Invalid Request");
  }
  const isNotification = msg.id === undefined;
  const { id, method, params = {} } = msg;

  switch (method) {
    case "initialize": {
      const asked = String(params.protocolVersion || "");
      return ok(id, {
        protocolVersion: VERSIONS.includes(asked) ? asked : MCP.protocolVersion,
        capabilities: MCP.capabilities,
        serverInfo: MCP.serverInfo,
        instructions: MCP.instructions,
      });
    }
    case "ping":
      return isNotification ? undefined : ok(id, {});
    case "tools/list":
      return ok(id, { tools: TOOLS.map(({ name, description, inputSchema, annotations }) => ({ name, description, inputSchema, annotations })) });
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return fail(id, -32602, `Unknown tool: ${String(params.name)}`);
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data = (tool.run as (a: any) => unknown)(params.arguments ?? {});
        return ok(id, { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data, isError: false });
      } catch (e) {
        return ok(id, { content: [{ type: "text", text: e instanceof Error ? e.message : String(e) }], isError: true });
      }
    }
    default:
      if (isNotification) return undefined; // notifications/initialized, notifications/cancelled…
      return fail(id, -32601, `Method not found: ${method}`);
  }
}
