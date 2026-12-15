/* Pages publiques du site (sans dépendance : aussi lu par next.config.ts). */

/** Pages publiques du site (chemin, version Markdown, titre, résumé). */
export const PAGES = [
  { path: "/", md: "/index.md", title: "Accueil", summary: "Présentation d'ALPES GROUP, de ses trois pôles phares et de ses huit domaines d'activité." },
  { path: "/groupe/", md: "/groupe.md", title: "Le groupe (à propos)", summary: "Qui sommes-nous : mission, vision, organisation et valeurs du groupe." },
  { path: "/tapis-clean/", md: "/tapis-clean.md", title: "Tapis Clean", summary: "Pôle 01 : lavage de tapis, moquettes, canapés, salons et matelas. Lavage à 10 000 FCFA, ramassage et livraison gratuits." },
  { path: "/ag-nettoyage/", md: "/ag-nettoyage.md", title: "AG Nettoyage", summary: "Pôle 02 : nettoyage de bureaux, domiciles, commerces et vitres, en ponctuel ou en contrat d'entretien." },
  { path: "/fin-de-chantier/", md: "/fin-de-chantier.md", title: "Fin de chantier", summary: "Pôle 03 : nettoyage et remise en état après travaux (gravats, dépoussiérage, sols, vitres, livraison)." },
  { path: "/contact/", md: "/contact.md", title: "Contact et devis gratuit", summary: "Formulaire de devis (envoi par WhatsApp ou e-mail), téléphones, e-mail, adresse et horaires." },
  { path: "/mentions-legales/", md: "/mentions-legales.md", title: "Mentions légales et conditions d'utilisation", summary: "Éditeur, hébergeur, conditions d'utilisation du site et données personnelles." },
] as const;
