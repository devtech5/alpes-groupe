/* ==========================================================================
   ALPES GROUP — Données structurées JSON-LD (schema.org)
   ========================================================================== */

import { SERVICES } from "@/lib/agent";
import { POLES, SITE, type PoleKey } from "@/lib/site";

const ID = {
  org: `${SITE.url}/#organization`,
  site: `${SITE.url}/#website`,
  pole: (k: PoleKey) => `${SITE.url}/${k}/#business`,
};

const ADDRESS = { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" };
const AREA = { "@type": "City", name: "Abidjan" };
const HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
};
const phone = (s?: string) => (s ? s.replace(/\s/g, "") : undefined);

function pole(k: PoleKey) {
  const p = POLES[k];
  const s = SERVICES[k];
  return {
    "@type": k === "fin-de-chantier" ? "HomeAndConstructionBusiness" : "LocalBusiness",
    "@id": ID.pole(k),
    name: p.nom,
    description: s.description,
    url: `${SITE.url}/${k}/`,
    parentOrganization: { "@id": ID.org },
    email: SITE.email,
    telephone: phone(p.telephone),
    address: k === "ag-nettoyage" ? { ...ADDRESS, addressLocality: "Bingerville" } : ADDRESS,
    areaServed: AREA,
    openingHoursSpecification: HOURS,
    priceRange: k === "tapis-clean" ? "10000 FCFA" : undefined,
    currenciesAccepted: "XOF",
    sameAs: p.facebook ? [p.facebook] : undefined,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Prestations ${p.nom}`,
      itemListElement: s.prestations.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, provider: { "@id": ID.pole(k) }, areaServed: AREA },
        ...(k === "tapis-clean" && name === "Lavage de tapis" ? { price: 10000, priceCurrency: "XOF" } : {}),
      })),
    },
  };
}

/** Graphe commun à toutes les pages : le groupe, ses pôles et le site. */
export function siteGraph() {
  const poles = Object.keys(POLES) as PoleKey[];
  return [
    {
      "@type": "Organization",
      "@id": ID.org,
      name: SITE.nom,
      alternateName: ["ALPES Group", "Alpes Groupe"],
      slogan: "Services & solutions multiples",
      description: "Groupe ivoirien de services et solutions multiples basé à Abidjan : entretien, transport, BTP, immobilier, informatique, commerce, agro-pastoral et événementiel.",
      url: `${SITE.url}/`,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
      image: `${SITE.url}/img/og-image.png`,
      email: SITE.email,
      telephone: phone(POLES["tapis-clean"].telephone),
      address: ADDRESS,
      areaServed: { "@type": "Country", name: "Côte d'Ivoire" },
      knowsAbout: ["Lavage de tapis", "Nettoyage professionnel", "Nettoyage de fin de chantier", "Transport", "BTP", "Immobilier", "Informatique", "Commerce", "Agro-pastoral", "Événementiel"],
      sameAs: [SITE.facebook.groupe, SITE.facebook.tapis, SITE.facebook.ag],
      contactPoint: poles
        .filter((k) => POLES[k].telephone)
        .map((k) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          name: POLES[k].nom,
          telephone: phone(POLES[k].telephone),
          email: SITE.email,
          areaServed: "CI",
          availableLanguage: "fr",
        })),
      subOrganization: poles.map((k) => ({ "@id": ID.pole(k) })),
    },
    ...poles.map(pole),
    {
      "@type": "WebSite",
      "@id": ID.site,
      url: `${SITE.url}/`,
      name: SITE.nom,
      inLanguage: "fr",
      publisher: { "@id": ID.org },
    },
  ];
}

/** Nœud WebPage d'une page. */
export function webPage(path: string, name: string, extra: Record<string, unknown> = {}) {
  return {
    "@type": path === "/groupe/" ? "AboutPage" : path === "/contact/" ? "ContactPage" : "WebPage",
    "@id": `${SITE.url}${path}#webpage`,
    url: SITE.url + path,
    name,
    inLanguage: "fr",
    isPartOf: { "@id": ID.site },
    about: { "@id": ID.org },
    ...extra,
  };
}

/** Balise <script type="application/ld+json"> (contenu protégé contre l'injection HTML). */
export function ldJson(graph: unknown[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
