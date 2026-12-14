/*
 * ALPES GROUP — Coordonnées du site
 * ---------------------------------------------------------------
 * Modifiez UNIQUEMENT les valeurs ci-dessous : elles sont reprises
 * automatiquement sur toutes les pages (barre du haut, pied de page,
 * page Contact, bouton WhatsApp flottant et formulaire de devis).
 *
 * Coordonnées relevées sur les pages Facebook du groupe et des pôles.
 */
window.ALPES_CONFIG = {
  // Numéros du groupe : sur les pages du groupe, la page Fin de chantier et
  // pour les demandes « Plusieurs pôles » ou « Autre domaine », le site affiche
  // les numéros de ces pôles et laisse le visiteur choisir.
  contactsGroupe: ["tapis-clean", "ag-nettoyage"],

  // Adresse e-mail (commune aux pages Facebook de Tapis Clean et d'AG Nettoyage)
  email: "ak.services710@gmail.com",

  // Adresse / zone d'intervention
  adresse: "Abidjan, Côte d'Ivoire",

  // Horaires (les pages Facebook indiquent « Toujours ouvert »)
  horaires: "Ouvert 7j/7",

  // Coordonnées propres à chaque pôle : utilisées sur la page du pôle
  // et quand le pôle est choisi dans le formulaire de devis.
  // Un pôle sans numéro propose les numéros du groupe (contactsGroupe).
  poles: {
    "tapis-clean": {
      nom: "Tapis Clean",
      logo: "assets/img/tapis-clean-logo.webp",
      telephone: "+225 07 67 84 51 47",
      whatsapp: "2250767845147"
    },
    "ag-nettoyage": {
      nom: "AG Nettoyage",
      logo: "assets/img/ag-nettoyage-logo.webp",
      telephone: "+225 05 09 28 10 65",
      whatsapp: "2250509281065",
      adresse: "Bingerville, Abidjan"
    },
    "fin-de-chantier": {
      nom: "Fin de chantier",
      logo: "assets/img/fin-de-chantier-mark.svg"
      // Pas de numéro dédié : le visiteur choisit parmi les numéros du groupe
    }
  },

  // Pages Facebook du groupe et des pôles
  facebookGroupe: "https://www.facebook.com/profile.php?id=61593900487984",
  facebookTapisClean: "https://www.facebook.com/tapisclean710",
  facebookAgNettoyage: "https://www.facebook.com/profile.php?id=61594031379506"
};
