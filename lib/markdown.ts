/* ==========================================================================
   ALPES GROUP — Versions Markdown des pages (pour les agents IA)
   Servies sur /index.md, /groupe.md… et à la place du HTML quand un client
   demande « Accept: text/markdown ». Les textes résument ceux des pages :
   pensez à les mettre à jour quand une page change.
   ========================================================================== */

import { DOMAINES, SERVICES } from "@/lib/agent";
import { PAGES } from "@/lib/pages";
import { POLES, SITE, waHref, type PoleKey } from "@/lib/site";

const u = (p: string) => SITE.url + p;

function contacts() {
  const lines = (Object.keys(POLES) as PoleKey[])
    .filter((k) => POLES[k].telephone)
    .map((k) => `- ${POLES[k].nom} : ${POLES[k].telephone} (téléphone et [WhatsApp](${waHref(POLES[k].whatsapp)}))`);
  return [
    ...lines,
    `- E-mail : ${SITE.email}`,
    `- Adresse : ${SITE.adresse}${POLES["ag-nettoyage"].adresse ? ` (AG Nettoyage : ${POLES["ag-nettoyage"].adresse})` : ""}`,
    `- Horaires : ${SITE.horaires}`,
    `- Devis gratuit : ${u("/contact/")}`,
  ].join("\n");
}

const list = (items: readonly string[]) => items.map((s) => `- ${s}`).join("\n");

function pole(k: PoleKey, intro: string, sections: string) {
  const s = SERVICES[k];
  return `# ${POLES[k].nom}, un pôle ${SITE.nom}

${intro}

${s.prix ? `**Tarif :** ${s.prix}\n\n` : ""}## Prestations

${list(s.prestations)}

${sections}

## Contact

${contacts()}

Page : ${u(`/${k}/`)}
`;
}

const DOCS: Record<string, () => string> = {
  "index.md": () => `# ${SITE.nom} — Services & solutions multiples

${SITE.nom} est un groupe ivoirien de services et solutions multiples, basé à Abidjan (Côte d'Ivoire). Il est actif dans huit domaines : ${DOMAINES.join(", ").toLowerCase()}.

L'entretien est porté par trois pôles phares :

- **[Tapis Clean](${u("/tapis-clean/")})** : lavage de tapis, moquettes, canapés, salons et matelas. Lavage à 10 000 FCFA, ramassage et livraison gratuits.
- **[AG Nettoyage](${u("/ag-nettoyage/")})** : nettoyage de bureaux, domiciles, commerces et vitres, en ponctuel ou en contrat d'entretien.
- **[Fin de chantier](${u("/fin-de-chantier/")})** : nettoyage et remise en état après travaux (gravats, dépoussiérage, décapage des sols, vitres, livraison).

## Notre méthode

1. Vous nous contactez (téléphone, WhatsApp ou formulaire).
2. Diagnostic et devis gratuit.
3. Intervention avec le matériel et les produits adaptés.
4. Contrôle qualité avec vous.

## Questions fréquentes

- **Le devis est-il gratuit ?** Oui, sans engagement.
- **Particuliers et entreprises ?** Oui : maisons, villas, appartements, bureaux, commerces, résidences, promoteurs.
- **Nettoyez-vous après des travaux ?** Oui, c'est la mission du pôle Fin de chantier.
- **Quels tapis lavez-vous ?** Modernes, orientaux, berbères, shaggy, en laine ou synthétiques, moquettes.
- **Combien coûte le lavage d'un tapis ?** 10 000 FCFA chez Tapis Clean, ramassage et livraison gratuits ; devis pour moquettes, salons, matelas ou plusieurs pièces.
- **Combien de temps ?** Selon la taille, la matière, l'état et le séchage ; précisé au devis.
- **Contrats d'entretien ?** Oui, AG Nettoyage propose des formules quotidiennes, hebdomadaires ou mensuelles.

## Contact

${contacts()}

## Pages

${PAGES.map((p) => `- [${p.title}](${u(p.path)}) ([Markdown](${u(p.md)})) : ${p.summary}`).join("\n")}
`,

  "groupe.md": () => `# Qui sommes-nous ? — ${SITE.nom}

${SITE.nom} est un groupe ivoirien basé à Abidjan, qui accompagne particuliers, entreprises et partenaires dans plusieurs secteurs d'activité : ${DOMAINES.join(", ").toLowerCase()}.

L'entretien est porté par trois pôles phares : Tapis Clean (tapis, moquettes, salons, matelas), AG Nettoyage (bureaux, domiciles, vitres) et Fin de chantier (nettoyage et remise en état après travaux).

## Mission, vision et engagement

- **Mission** : offrir des services fiables et soignés qui améliorent le confort, l'hygiène et l'image des lieux de vie et de travail.
- **Vision** : bâtir un groupe organisé, dynamique et reconnu, capable de répondre à des besoins variés sous une même bannière.
- **Engagement** : écouter, conseiller et tenir parole : délais respectés, travail contrôlé, relation de confiance.

## Organisation

Une direction générale commune et des pôles spécialisés :

- Pôle 01 [Tapis Clean](${u("/tapis-clean/")})
- Pôle 02 [AG Nettoyage](${u("/ag-nettoyage/")})
- Pôle 03 [Fin de chantier](${u("/fin-de-chantier/")})
- Autres domaines : ${DOMAINES.slice(1).join(", ")}

## Nos valeurs

Rigueur, respect, honnêteté, ponctualité, esprit d'équipe, sens du service.

## Contact

${contacts()}
`,

  "tapis-clean.md": () => pole(
    "tapis-clean",
    "Le spécialiste du lavage de tapis, moquettes, salons et matelas à Abidjan. Chaque pièce est examinée avant traitement (laine, soie, synthétique, velours, tissus d'ameublement) pour choisir la méthode adaptée. Séchage assuré même par temps de pluie. Particuliers et professionnels.",
    `## Matières traitées

Tapis orientaux et persans, berbères, shaggy, en laine, synthétiques, en coton, tapis de prière, tapis d'enfants, tapis d'entrée, moquettes, canapés en tissu, fauteuils et chaises, matelas, coussins.

## Procédé en 6 étapes

1. Ramassage gratuit à domicile (ou intervention sur place).
2. Diagnostic des fibres, couleurs et taches.
3. Dépoussiérage en profondeur.
4. Lavage : shampouinage, détachage, rinçage.
5. Séchage contrôlé.
6. Contrôle et livraison gratuite.`,
  ),

  "ag-nettoyage.md": () => pole(
    "ag-nettoyage",
    "Le nettoyage professionnel pour les entreprises et les particuliers, basé à Bingerville (Abidjan) : bureaux, domiciles, commerces et vitres, en intervention ponctuelle ou en contrat régulier, avec un personnel formé et des horaires adaptés.",
    `## Pour qui ?

Entreprises et bureaux, particuliers, commerces et restaurants, résidences et immeubles, écoles et centres de formation, associations et lieux d'accueil.

## Formules (devis personnalisé)

- **Ponctuelle** : grand ménage, emménagement, avant ou après un événement.
- **Régulière** : passages quotidiens, hebdomadaires ou mensuels, équipe dédiée.
- **Sur mesure** : cahier des charges personnalisé, prestations combinées avec les autres pôles, interlocuteur unique.

## Démarche

1. Visite et écoute. 2. Proposition sur mesure. 3. Intervention selon le planning. 4. Suivi qualité.`,
  ),

  "fin-de-chantier.md": () => pole(
    "fin-de-chantier",
    "Nettoyage et remise en état après construction, rénovation ou aménagement de logements, bureaux et commerces : gravats, poussière fine, traces de ciment, de colle et de peinture. Intervention coordonnée avec les autres corps de métier pour respecter les délais de livraison.",
    `## Phases d'intervention

- **Phase 1, gros nettoyage** : évacuation des gravats et des chutes, balayage, retrait des grosses salissures.
- **Phase 2, nettoyage de finition** : dépoussiérage du sol au plafond, décapage des sols, vitres, menuiseries, sanitaires.
- **Phase 3, nettoyage de livraison** : dernier dépoussiérage, désinfection, contrôle final avec vous.

## Pour qui ?

Promoteurs immobiliers, entreprises du BTP, architectes et maîtres d'œuvre, particuliers après rénovation, commerces avant ouverture, bureaux et aménagements.

## Démarche

1. Visite du chantier. 2. Devis détaillé. 3. Intervention coordonnée. 4. Contrôle et réception.`,
  ),

  "contact.md": () => `# Contact et devis gratuit — ${SITE.nom}

Une question, un devis, un rendez-vous ? Le devis est gratuit et sans engagement.

## Coordonnées

${contacts()}

## Pages Facebook

- ALPES Group : ${SITE.facebook.groupe}
- Tapis Clean : ${SITE.facebook.tapis}
- AG Nettoyage : ${SITE.facebook.ag}

## Formulaire de devis

Le formulaire de ${u("/contact/")} prépare un message récapitulatif et l'ouvre dans WhatsApp (numéro du pôle choisi) ou dans la messagerie e-mail ; la personne confirme l'envoi. Champs : nom (obligatoire), téléphone (obligatoire), e-mail, pôle ou domaine (obligatoire : Tapis Clean, AG Nettoyage, Fin de chantier, plusieurs pôles, autre domaine), prestation, date souhaitée, lieu d'intervention, message.

Le pôle peut être présélectionné : \`/contact/?pole=tapis-clean\`, \`ag-nettoyage\`, \`fin-de-chantier\`, \`plusieurs\` ou \`autre\`.

Les agents peuvent aussi utiliser l'outil \`prepare_quote_request\` (WebMCP sur les pages du site, ou serveur MCP : ${u("/mcp/")}).
`,

  "mentions-legales.md": () => `# Mentions légales et conditions d'utilisation — ${SITE.nom}

Version complète : ${u("/mentions-legales/")}

- **Éditeur** : ${SITE.nom}, ${SITE.adresse}. Contact : ${SITE.email}.
- **Hébergeur** : Hostinger International Ltd.
- **Conditions d'utilisation** : site d'information sur les services du groupe ; les prix et descriptions sont indicatifs, seul le devis fait foi.
- **Données personnelles** : le site ne stocke aucune donnée ; les demandes de devis sont envoyées par WhatsApp ou e-mail et servent uniquement à y répondre.
- **Usage des contenus** : indexation et citation autorisées, entraînement de modèles d'IA non autorisé (voir robots.txt, Content-Signal).
`,
};

export const MARKDOWN_DOCS = Object.keys(DOCS);

export function markdown(doc: string): string | undefined {
  return DOCS[doc]?.();
}
