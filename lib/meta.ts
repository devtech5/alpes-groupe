import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Balises de titre, description et partage (Facebook, WhatsApp…) d'une page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = SITE.url + path;
  const image = { url: `${SITE.url}/img/og-image.png`, width: 1200, height: 630, alt: "ALPES GROUP — Services & solutions multiples" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, types: { "text/markdown": SITE.url + mdPath(path) } },
    openGraph: { type: "website", siteName: SITE.nom, locale: "fr_FR", title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Version Markdown d'une page : « / » → « /index.md », « /groupe/ » → « /groupe.md ». */
export const mdPath = (path: string) => (path === "/" ? "/index.md" : path.replace(/\/$/, "") + ".md");
