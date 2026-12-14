/* ==========================================================================
   ALPES GROUP — Coordonnées et réglages du site
   Modifiez ce fichier pour changer un numéro, l'e-mail ou un lien :
   toutes les pages se mettent à jour à la prochaine compilation.
   ========================================================================== */

export type PoleKey = "tapis-clean" | "ag-nettoyage" | "fin-de-chantier";

export type Pole = {
  nom: string;
  /** Numéro affiché, au format international */
  telephone?: string;
  /** Numéro WhatsApp : chiffres uniquement, indicatif compris (225…) */
  whatsapp?: string;
  adresse?: string;
  facebook?: string;
};

export const SITE = {
  nom: "ALPES GROUP",
  /** Adresse publique du site (sans « / » final) : utilisée pour les balises de partage et le plan du site. */
  url: (process.env.SITE_URL || "https://alpes-groupe.com").replace(/\/$/, ""),
  email: "ak.services710@gmail.com",
  adresse: "Abidjan, Côte d'Ivoire",
  horaires: "Ouvert 7j/7",
  facebook: {
    groupe: "https://www.facebook.com/profile.php?id=61593900487984",
    tapis: "https://www.facebook.com/tapisclean710",
    ag: "https://www.facebook.com/profile.php?id=61594031379506",
  },
  /** Numéros proposés au choix sur les pages sans numéro propre (groupe, Fin de chantier). */
  contactsGroupe: ["tapis-clean", "ag-nettoyage"] as PoleKey[],
} as const;

export const POLES: Record<PoleKey, Pole> = {
  "tapis-clean": {
    nom: "Tapis Clean",
    telephone: "+225 07 67 84 51 47",
    whatsapp: "2250767845147",
    facebook: SITE.facebook.tapis,
  },
  "ag-nettoyage": {
    nom: "AG Nettoyage",
    telephone: "+225 05 09 28 10 65",
    whatsapp: "2250509281065",
    adresse: "Bingerville, Abidjan",
    facebook: SITE.facebook.ag,
  },
  "fin-de-chantier": {
    nom: "Fin de chantier",
  },
};

export const isPole = (v: string | null | undefined): v is PoleKey => !!v && v in POLES;

/** Page à partir de son chemin : « /tapis-clean/ » ou « tapis-clean.html » → "tapis-clean", accueil → "". */
export function pageFromPath(pathname: string | null): string {
  const seg = (pathname || "").split("/").filter(Boolean).pop() || "";
  const page = seg.replace(/\.html$/, "");
  return page === "index" ? "" : page;
}

/** Pôle de la page à partir de son chemin (« /tapis-clean/ » → "tapis-clean"). */
export function poleFromPath(pathname: string | null): PoleKey | undefined {
  const page = pageFromPath(pathname);
  return isPole(page) ? page : undefined;
}

const digits = (s: string | undefined) => (s || "").replace(/\D/g, "");

export const telHref = (num?: string) => "tel:+" + digits(num);
export const waHref = (num?: string, msg?: string | null) =>
  "https://wa.me/" + digits(num) + (msg ? "?text=" + encodeURIComponent(msg) : "");

/** Pôle dont le numéro s'applique, ou undefined s'il faut laisser choisir. */
export function numberPole(kind: "tel" | "wa", pole?: PoleKey): PoleKey | undefined {
  const key = kind === "tel" ? "telephone" : "whatsapp";
  if (pole && POLES[pole][key]) return pole;
  return SITE.contactsGroupe.length === 1 ? SITE.contactsGroupe[0] : undefined;
}

/** Numéros du groupe, un par pôle (pour le choix « Tapis Clean / AG Nettoyage »). */
export function groupNumbers(kind: "tel" | "wa", msg?: string | null) {
  return SITE.contactsGroupe.map((k) => {
    const p = POLES[k];
    return {
      key: k,
      nom: p.nom,
      numero: p.telephone || "",
      href: kind === "tel" ? telHref(p.telephone) : waHref(p.whatsapp, msg),
    };
  });
}

/** Numéro affiché pour un pôle (ou le premier numéro du groupe). */
export const telOf = (pole?: PoleKey) => POLES[numberPole("tel", pole) || SITE.contactsGroupe[0]].telephone || "";
