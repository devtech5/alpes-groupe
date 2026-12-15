"use client";

import { useEffect } from "react";
import { TOOLS } from "@/lib/agent";

// WebMCP (https://webmachinelearning.github.io/webmcp/) : expose aux agents du navigateur
// les mêmes outils que le serveur MCP (/mcp). Sans effet si le navigateur ne le prend pas en charge.

type ToolDef = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<unknown>;
};
type ModelContext = {
  registerTool?: (tool: ToolDef, options?: { signal?: AbortSignal }) => unknown;
  unregisterTool?: (name: string) => void;
};

export function WebMcp() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    const ctrl = new AbortController();
    const names: string[] = [];
    for (const t of TOOLS) {
      try {
        mc.registerTool(
          {
            name: t.name,
            description: t.description,
            inputSchema: t.inputSchema,
            annotations: t.annotations,
            execute: async (input) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const data = (t.run as (a: any) => unknown)(input ?? {});
              return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data };
            },
          },
          { signal: ctrl.signal },
        );
        names.push(t.name);
      } catch {
        /* outil déjà enregistré ou API différente : on continue */
      }
    }
    return () => {
      ctrl.abort();
      for (const n of names) {
        try { mc.unregisterTool?.(n); } catch { /* déjà retiré */ }
      }
    };
  }, []);
  return null;
}
