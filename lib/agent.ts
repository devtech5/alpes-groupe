/* ==========================================================================
   ALPES GROUP — Informations et outils pour les agents IA
   Source unique pour : les outils WebMCP (navigateur), le serveur MCP (/mcp),
   llms.txt et les versions Markdown des pages. Utilisable côté client et serveur.
   ========================================================================== */

import { POLES, SITE, groupNumbers, numberPole, waHref, type PoleKey } from "@/lib/site";

export { PAGES } from "@/lib/pages";

/** Prestations proposées, par pôle (mêmes intitulés que le formulaire de devis). */
export const SERVICES: Record<PoleKey, { description: string; prestations: string[]; prix?: string }> = {
  "tapis-clean": {
    description: "Lavage professionnel de tapis, moquettes, canapés, salons et matelas : lavage en profondeur, détachage et désodorisation.",
    prestations: ["Lavage de tapis", "Nettoyage de moquette", "Nettoyage de canapé / salon", "Nettoyage de matelas", "Détachage / désodorisation"],
    prix: "Lavage de tapis à 10 000 FCFA, ramassage et livraison gratuits. Devis sur demande pour moquettes, salons, matelas ou plusieurs pièces.",
  },
  "ag-nettoyage": {
    description: "Nettoyage de bureaux, domiciles, commerces et vitres, en intervention ponctuelle ou en contrat d'entretien régulier (quotidien, hebdomadaire ou mensuel).",
    prestations: ["Nettoyage de bureaux", "Nettoyage de domicile / villa", "Nettoyage de vitres", "Grand ménage / remise en état", "Contrat d'entretien régulier", "Désinfection des surfaces"],
    prix: "Devis personnalisé et gratuit, établi après échange ou visite.",
  },
  "fin-de-chantier": {
    description: "Nettoyage et remise en état après construction, rénovation ou aménagement, pour des locaux prêts à être livrés.",
    prestations: ["Nettoyage de fin de chantier", "Évacuation des gravats et déchets", "Décapage et nettoyage des sols", "Vitres et menuiseries (traces de peinture, ciment)", "Remise en état avant livraison", "Nettoyage après rénovation"],
    prix: "Devis gratuit établi après visite du chantier.",
  },
};

export const DOMAINES = ["Entretien", "Transport", "BTP", "Immobilier", "Informatique", "Commerce", "Agro-pastoral", "Événementiel"];

const POLE_URL = (k: PoleKey) => `${SITE.url}/${k}/`;

/** Coordonnées complètes du groupe et de ses pôles. */
export function contactInfo() {
  return {
    nom: SITE.nom,
    site: SITE.url,
    email: SITE.email,
    adresse: SITE.adresse,
    horaires: SITE.horaires,
    devis: `${SITE.url}/contact/`,
    poles: (Object.keys(POLES) as PoleKey[]).map((k) => ({
      id: k,
      nom: POLES[k].nom,
      page: POLE_URL(k),
      telephone: POLES[k].telephone || null,
      whatsapp: POLES[k].whatsapp ? waHref(POLES[k].whatsapp) : null,
      adresse: POLES[k].adresse || SITE.adresse,
      facebook: POLES[k].facebook || SITE.facebook.groupe,
    })),
    facebook: SITE.facebook.groupe,
  };
}

/** Catalogue des prestations (tous les pôles, ou un seul). */
export function listServices(pole?: string) {
  const keys = (Object.keys(SERVICES) as PoleKey[]).filter((k) => !pole || k === pole);
  return {
    poles: keys.map((k) => ({ id: k, nom: POLES[k].nom, page: POLE_URL(k), ...SERVICES[k] })),
    autres_domaines: DOMAINES.slice(1),
  };
}

export type QuoteInput = {
  nom: string;
  telephone: string;
  pole: PoleKey | "plusieurs" | "autre";
  prestation?: string;
  lieu?: string;
  date?: string;
  message?: string;
  email?: string;
};

/**
 * Prépare une demande de devis : le message récapitulatif et les liens WhatsApp / e-mail
 * qui l'envoient. Rien n'est envoyé : la personne valide l'envoi elle-même.
 */
export function prepareQuote(q: QuoteInput) {
  if (!q || typeof q.nom !== "string" || q.nom.trim().length < 2) throw new Error("Le champ « nom » est obligatoire.");
  if (typeof q.telephone !== "string" || q.telephone.replace(/\D/g, "").length < 8) throw new Error("Le champ « telephone » doit contenir un numéro valide.");
  const pole = q.pole in POLES ? (q.pole as PoleKey) : undefined;
  if (!pole && q.pole !== "plusieurs" && q.pole !== "autre") throw new Error("Le champ « pole » doit valoir tapis-clean, ag-nettoyage, fin-de-chantier, plusieurs ou autre.");
  const libelle = pole ? POLES[pole].nom : q.pole === "plusieurs" ? "Plusieurs pôles" : "Autre domaine";
  const greet = pole && pole !== "fin-de-chantier" ? POLES[pole].nom : SITE.nom;
  const lines = [`Bonjour ${greet}, je souhaite obtenir un devis.`, "", `• Nom : ${q.nom.trim()}`, `• Téléphone : ${q.telephone.trim()}`];
  if (q.email) lines.push(`• E-mail : ${q.email}`);
  lines.push(`• Pôle / domaine : ${libelle}`);
  if (q.prestation) lines.push(`• Prestation : ${q.prestation}`);
  if (q.lieu) lines.push(`• Lieu d'intervention : ${q.lieu}`);
  if (q.date) lines.push(`• Date souhaitée : ${q.date}`);
  if (q.message) lines.push("", `Message : ${q.message}`);
  const message = lines.join("\n");

  const target = numberPole("wa", pole);
  const whatsapp = target
    ? [{ pole: POLES[target].nom, numero: POLES[target].telephone, url: waHref(POLES[target].whatsapp, message) }]
    : groupNumbers("wa", message).map((o) => ({ pole: o.nom, numero: o.numero, url: o.href }));
  const email = `mailto:${SITE.email}?subject=${encodeURIComponent("Demande de devis – " + libelle)}&body=${encodeURIComponent(message)}`;
  return {
    message,
    whatsapp,
    email,
    note: "La demande n'est pas encore envoyée : ouvrir un lien WhatsApp (ou le lien e-mail) et appuyer sur « Envoyer ».",
  };
}

const POLE_ENUM = ["tapis-clean", "ag-nettoyage", "fin-de-chantier"];

/** Outils exposés aux agents (WebMCP dans le navigateur, MCP sur /mcp). */
export const TOOLS = [
  {
    name: "get_contact_info",
    description: "Coordonnées d'ALPES GROUP et de ses pôles (Tapis Clean, AG Nettoyage, Fin de chantier) : téléphones, WhatsApp, e-mail, adresse, horaires et pages Facebook.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    run: () => contactInfo(),
  },
  {
    name: "list_services",
    description: "Liste les prestations et tarifs des pôles d'entretien d'ALPES GROUP à Abidjan (lavage de tapis, nettoyage de bureaux et domiciles, nettoyage après travaux), ainsi que les autres domaines du groupe.",
    inputSchema: {
      type: "object",
      properties: { pole: { type: "string", enum: POLE_ENUM, description: "Limiter la liste à un pôle." } },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    run: (a: { pole?: string }) => listServices(a?.pole),
  },
  {
    name: "prepare_quote_request",
    description: "Prépare une demande de devis gratuit auprès d'ALPES GROUP. Renvoie le message récapitulatif et des liens WhatsApp et e-mail pré-remplis ; la personne doit ouvrir un lien et confirmer l'envoi elle-même.",
    inputSchema: {
      type: "object",
      properties: {
        nom: { type: "string", description: "Nom complet du demandeur." },
        telephone: { type: "string", description: "Numéro de téléphone du demandeur (format international de préférence, ex. +225…)." },
        pole: { type: "string", enum: [...POLE_ENUM, "plusieurs", "autre"], description: "Pôle concerné, « plusieurs » pour plusieurs pôles, « autre » pour un autre domaine du groupe." },
        prestation: { type: "string", description: "Prestation souhaitée (voir list_services)." },
        lieu: { type: "string", description: "Lieu d'intervention : commune, quartier." },
        date: { type: "string", description: "Date souhaitée (AAAA-MM-JJ)." },
        email: { type: "string", description: "Adresse e-mail du demandeur (facultative)." },
        message: { type: "string", description: "Détails : dimensions du tapis, surface, fréquence, contraintes d'horaires…" },
      },
      required: ["nom", "telephone", "pole"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    run: (a: QuoteInput) => prepareQuote(a),
  },
] as const;
