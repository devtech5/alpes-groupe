import type { NextConfig } from "next";

// BASE_PATH : sous-dossier de publication (ex. "/alpes-groupe" sur GitHub Pages).
// Laisser vide pour un domaine propre (alpes-groupe.com) ou Vercel.
const basePath = process.env.BASE_PATH || "";

// output "export" : site statique dans out/ (dépôt manuel, GitHub Actions).
// Hostinger (application Node.js) remplace ce réglage par "standalone" et
// lance lui-même le serveur : son répertoire de sortie doit rester ".next".
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
