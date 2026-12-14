import type { NextConfig } from "next";
import { PAGES } from "./lib/pages";

// BASE_PATH : sous-dossier de publication (ex. "/alpes-groupe" sur GitHub Pages).
// Laisser vide pour un domaine propre (alpes-groupe.com) ou Vercel.
const basePath = process.env.BASE_PATH || "";

// En-têtes et réécritures pour les agents IA. Ils s'appliquent quand le site tourne
// sur le serveur Node.js de Next.js (Hostinger, mode « standalone ») ; pour l'export
// statique, public/.htaccess fait la même chose sur Apache / LiteSpeed (Next.js affiche
// alors un simple avertissement « will not automatically work with output: export »).
const link = (md: string) =>
  [
    `<${basePath}${md}>; rel="alternate"; type="text/markdown"`,
    `<${basePath}/llms.txt>; rel="describedby"; type="text/plain"`,
    `<${basePath}/.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
  ].join(", ");

// output "export" : site statique dans out/ (dépôt manuel, GitHub Actions).
// Hostinger (application Node.js) remplace ce réglage par "standalone" et
// lance lui-même le serveur : son répertoire de sortie doit rester ".next".
// NEXT_OUTPUT=standalone reproduit ce mode en local (npm run build puis node .next/standalone/server.js).
const nextConfig: NextConfig = {
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,

  async headers() {
    return PAGES.map((p) => ({
      source: p.path,
      headers: [
        { key: "Link", value: link(p.md) },
        { key: "Vary", value: "Accept" },
      ],
    }));
  },

  // Accept: text/markdown → version Markdown de la page (avant les fichiers et pages).
  async rewrites() {
    return {
      beforeFiles: PAGES.map((p) => ({
        source: p.path,
        has: [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }],
        destination: p.md,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
