import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = ["/", "/groupe/", "/tapis-clean/", "/ag-nettoyage/", "/fin-de-chantier/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: SITE.url + p,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.8,
  }));
}
