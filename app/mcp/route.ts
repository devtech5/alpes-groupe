import { handleRpc } from "@/lib/mcp";

// Nécessaire pour l'export statique (où /mcp n'existe pas) ; POST reste traité à chaque requête.
export const dynamic = "force-static";

// Serveur MCP (Streamable HTTP, sans état ni authentification) : POST https://alpes-groupe.com/mcp/ (/mcp redirige en 308)
// Disponible quand le site tourne sur un serveur Node.js (Hostinger) ; absent de l'export statique.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
};

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
  }
  const replies = (Array.isArray(body) ? body : [body]).map(handleRpc).filter((r) => r !== undefined);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });
  return Response.json(Array.isArray(body) ? replies : replies[0], { headers: CORS });
}

// Pas de flux SSE côté serveur : GET n'est pas pris en charge (spécification MCP).
export function GET() {
  return new Response("Method Not Allowed: send JSON-RPC requests with POST.", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
