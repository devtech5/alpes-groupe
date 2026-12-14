import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

const FILES: Record<string, string> = { "/": "app/page.tsx" };
const BUILD = new Date();

/** Date du dernier commit qui a touché la page (ou de ses données), sinon date de compilation. */
function lastModified(path: string): Date {
  const file = FILES[path] || `app${path}page.tsx`;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", file, "lib/site.ts"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (out) return new Date(out);
  } catch {
    /* pas de dépôt git (hébergeur) : date de compilation */
  }
  return BUILD;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: SITE.url + p.path,
    lastModified: lastModified(p.path),
    changeFrequency: "monthly",
    priority: p.path === "/" ? 1 : p.path === "/mentions-legales/" ? 0.3 : 0.8,
  }));
}
