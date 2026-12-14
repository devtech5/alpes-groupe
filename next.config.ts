import type { NextConfig } from "next";

// BASE_PATH : sous-dossier de publication (ex. "/alpes-groupe" sur GitHub Pages).
// Laisser vide pour un domaine propre (alpes-group.com) ou Vercel.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Feuille de style intégrée à chaque page : aucun fichier CSS ne bloque le premier affichage
  experimental: { inlineCss: true },
};

export default nextConfig;
