import { TOOLS } from "@/lib/agent";
import { MCP } from "@/lib/mcp";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// Carte du serveur MCP (SEP-1649) : https://alpes-groupe.com/.well-known/mcp/server-card.json
export function GET() {
  return Response.json({
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: MCP.protocolVersion,
    serverInfo: MCP.serverInfo,
    name: MCP.serverInfo.name,
    title: MCP.serverInfo.title,
    description: MCP.description,
    websiteUrl: SITE.url,
    documentationUrl: `${SITE.url}/llms.txt`,
    iconUrl: `${SITE.url}/icon.svg`,
    endpoint: `${SITE.url}/mcp/`,
    transport: { type: "streamable-http", endpoint: `${SITE.url}/mcp/` },
    capabilities: MCP.capabilities,
    authentication: { required: false, schemes: [] },
    instructions: MCP.instructions,
    tools: TOOLS.map(({ name, description, inputSchema, annotations }) => ({ name, description, inputSchema, annotations })),
    resources: [],
    prompts: [],
  });
}
