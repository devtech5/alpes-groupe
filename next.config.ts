import type { NextConfig } from "next";

// BASE_PATH : sous-dossier de publication (ex. "/alpes-groupe" sur GitHub Pages).
// Laisser vide pour un domaine propre (alpes-groupe.com) ou Vercel.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
