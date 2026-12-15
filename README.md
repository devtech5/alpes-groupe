# ALPES GROUP — Site vitrine

Site vitrine du groupe ivoirien **ALPES GROUP** (« Services & solutions multiples », Abidjan), actif dans huit domaines : entretien, transport, BTP, immobilier, informatique, commerce, agro-pastoral et événementiel.

Le domaine Entretien est porté par trois pôles phares :

- **Tapis Clean** : lavage professionnel de tapis, moquettes, canapés, salons et matelas ;
- **AG Nettoyage** : nettoyage de bureaux, domiciles, commerces et vitres, en ponctuel ou en contrat d'entretien ;
- **Fin de chantier** : nettoyage et remise en état après travaux (gravats, dépoussiérage, décapage des sols, vitres, livraison).

## Technique

Le site est construit avec **Next.js 16** (App Router, React 19, TypeScript) et publié en **export statique** : chaque page est générée à l'avance en HTML, puis servie telle quelle par n'importe quel hébergeur, sans serveur.

Ce qui le rend rapide :

- **HTML pré-rendu** : le contenu s'affiche avant même le chargement du JavaScript (bon LCP) ;
- **polices auto-hébergées** avec `next/font` : aucune requête vers Google, pas de décalage à l'affichage des polices (CLS nul) ;
- **une seule feuille de style** compressée (15 Ko), mise en cache par le navigateur pour toutes les pages ;
- **composants serveur** par défaut : seuls le menu, le choix du numéro, le formulaire, le comparateur avant/après et les animations envoient du JavaScript ;
- **navigation instantanée** entre les pages (`next/link` précharge les pages visibles à l'écran) ;
- images et fichiers versionnés (`/_next/static/…`), donc mis en cache longtemps par le navigateur.

Mesures Lighthouse (page d'accueil, mobile, réseau 4G lent appliqué), avant et après la migration :

| Version | Score performance | Premier affichage (FCP) | Contenu principal affiché (LCP) | Blocage (TBT) | Décalage (CLS) |
| --- | --- | --- | --- | --- | --- |
| Ancien site HTML | 89 | 1,6 s | 2,9 s | 280 ms | 0,005 |
| Next.js | 92 à 94 | 1,8 s | 1,8 s | 250 à 280 ms | 0 |

## Commandes

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install        # une seule fois
npm run dev        # développement sur http://localhost:3000
npm run build      # compilation : le site prêt à publier est dans out/
npm run preview    # aperçu local du dossier out/
npm start          # sert le dossier out/ (hébergement Node.js)
```

## Structure

```
app/
  layout.tsx            Gabarit commun : polices, en-tête, pied de page, boutons flottants
  globals.css           Styles (couleurs et polices dans les variables en tête de fichier)
  page.tsx              Accueil
  groupe/page.tsx       Le groupe
  tapis-clean/page.tsx  Pôle 01 Tapis Clean
  ag-nettoyage/page.tsx Pôle 02 AG Nettoyage
  fin-de-chantier/page.tsx  Pôle 03 Fin de chantier
  contact/page.tsx      Formulaire de devis et coordonnées
  not-found.tsx         Page 404
  icon.svg              Favicon
  mentions-legales/page.tsx  Mentions légales et conditions d'utilisation
  sitemap.ts            Plan du site (dates de modification tirées de git)
  robots.txt/route.ts   Consignes pour les robots, avec la ligne Content-Signal
  llms.txt/route.ts     Résumé du site pour les IA (llms.txt)
  [doc]/route.ts        Versions Markdown des pages : /index.md, /groupe.md…
  mcp/route.ts          Serveur MCP (outils pour agents IA), en hébergement Node.js
  .well-known/mcp/server-card.json/route.ts  Carte du serveur MCP
components/
  Header.tsx            Bandeau du haut, menu, sous-menu « Nos pôles », menu mobile
  Footer.tsx            Pied de page
  ContactLink.tsx       Liens « Appeler » / « WhatsApp », avec choix du numéro si besoin
  DevisForm.tsx         Formulaire de devis (envoi par WhatsApp ou e-mail)
  BeforeAfter.tsx       Comparateur avant / après
  Floating.tsx          Bouton WhatsApp flottant et retour en haut
  Reveal.tsx            Apparition des blocs au défilement
  JsonLd.tsx            Données structurées schema.org (JSON-LD)
  WebMcp.tsx            Outils WebMCP proposés aux agents IA du navigateur
  ScrollCue.tsx         Bouton « Défiler » des bannières
  Decor.tsx             Montagnes et bulles des bannières
  Icon.tsx              Icônes
lib/
  site.ts               Coordonnées : téléphones, WhatsApp, e-mail, adresse, horaires, pages Facebook
  meta.ts               Titres et balises de partage
  images.ts             Images du site
  agent.ts              Prestations et outils pour agents IA (WebMCP, MCP)
  markdown.ts           Textes des versions Markdown des pages
  schema.ts             Graphe JSON-LD : groupe, pôles, site
  pages.ts              Liste des pages (plan du site, llms.txt, en-têtes)
assets/img/             Logos et illustrations
public/img/og-image.png Image de partage (Facebook, WhatsApp…)
public/.htaccess        Réglages du serveur Apache / LiteSpeed (Hostinger)
.github/workflows/build.yml  Compilation automatique sur GitHub (archive prête à publier)
```

Couleurs : bleu roi `#2c4ba6` et or `#c9a24c` pour le groupe (d'après le logo), turquoise pour Tapis Clean, bleu pour AG Nettoyage, orange pour Fin de chantier.

## Mise en ligne

### Hostinger (hébergement retenu)

**Déploiement depuis GitHub (recommandé)** : dans hPanel, déployer depuis le dépôt `devtech5/alpes-groupe` avec ces réglages :

| Réglage | Valeur |
| --- | --- |
| Préréglage de framework | Next.js |
| Version de Node | 22.x (ou 20.x) |
| Répertoire root | `./` |
| Commande de compilation | `npm run build` |
| Gestionnaire de paquets | npm |
| Répertoire de sortie | `.next` (valeur proposée par Hostinger, à ne pas changer) |
| Variables d'environnement | aucune |

Hostinger compile toujours Next.js en mode serveur (« standalone ») et lance lui-même le serveur : le réglage `output: "export"` est remplacé et le dossier `out/` n'est pas créé. Avec `out` comme répertoire de sortie, le déploiement échoue (« No output directory found after build »). Les pages restent pré-générées à la compilation, le serveur les envoie telles quelles.

**Dépôt manuel des fichiers** (hébergement web classique, sans Node.js) :

1. Récupérer le site compilé, au choix :
   - sur GitHub : onglet **Actions** → dernière exécution de « Compilation du site » → **Artifacts** → `site-alpes-group` (archive zip) ;
   - ou en local : `npm run build`, puis le contenu du dossier `out/`.
2. Dans hPanel → **Gestionnaire de fichiers** (ou par FTP), vider `public_html` puis y déposer **le contenu** du dossier (et non le dossier lui-même) : `index.html`, `_next/`, `groupe/`, `contact/`… ainsi que le fichier caché **`.htaccess`** (page 404, compression, cache).
3. Dans hPanel → **Sécurité → SSL**, activer le certificat gratuit et l'option « Forcer HTTPS ».

L'adresse publique utilisée dans les balises de partage et le plan du site est `https://alpes-groupe.com` (valeur par défaut de `SITE_URL`). Pour un autre domaine : `SITE_URL=https://mon-domaine.com npm run build`.

### Autres hébergeurs

- **Vercel** ou **Netlify** : importer le dépôt, le framework Next.js est détecté ; le dossier publié est `out/`.
- **Sous-dossier** (ex. `https://exemple.com/site/`) : compiler avec `BASE_PATH=/site npm run build`.

## À compléter avant la mise en ligne

1. **Coordonnées** : elles viennent des pages Facebook et se modifient dans `lib/site.ts` (toutes les pages se mettent à jour à la compilation).
   - Tapis Clean : +225 07 67 84 51 47 (téléphone et WhatsApp) ; AG Nettoyage : +225 05 09 28 10 65 (Bingerville) ; e-mail commun : ak.services710@gmail.com.
   - Chaque page de pôle (barre du haut, bouton WhatsApp flottant) utilise le numéro du pôle, et le formulaire de devis envoie la demande au WhatsApp du pôle choisi.
   - Le groupe n'a pas de numéro propre : sur les pages du groupe et de Fin de chantier, et pour les demandes « Plusieurs pôles » ou « Autre domaine », les boutons « WhatsApp » ou « Appeler » proposent de choisir entre Tapis Clean et AG Nettoyage (réglage `contactsGroupe`).
   - La page Facebook de Tapis Clean affiche son WhatsApp à l'ancien format (+225 67 84 51 47) ; le site utilise le format à 10 chiffres (`2250767845147`). Vérifier que le bouton WhatsApp ouvre bien la bonne discussion.
2. **Pages Facebook** : `profile.php?id=61593900487984` (ALPES Group), `tapisclean710` (Tapis Clean) et `profile.php?id=61594031379506` (AG Nettoyage). Le pôle Fin de chantier n'a pas encore de page : il renvoie vers celle du groupe.
3. **Logos** : les logos de Tapis Clean et d'AG Nettoyage (`assets/img/*-logo.webp`) sont extraits des photos de profil Facebook (360 × 360 px, recadrés en cercle). Pour une meilleure netteté, les remplacer par les fichiers d'origine en conservant les mêmes noms. Le logo du groupe (`alpes-mark.svg`, `app/icon.svg`) et celui de Fin de chantier (`fin-de-chantier-mark.svg`) sont des créations provisoires.
4. **Photos** : le comparateur avant/après (`components/BeforeAfter.tsx`) utilise une illustration (`assets/img/tapis-motif.svg`). Pour de vraies photos, ajouter par exemple `avant.jpg` et `apres.jpg` dans `assets/img/`, les déclarer dans `lib/images.ts`, puis les utiliser dans le composant (supprimer alors le calque `.ba__dirt` et le filtre CSS `.ba__before img`, qui simulent la saleté).
5. **Tarif Tapis Clean** : le site reprend la mention de la page Facebook, « Lavage à 10 000 FCFA, ramassage et livraison gratuits ». Préciser si ce prix dépend de la taille du tapis.
6. **Mentions légales** (`app/mentions-legales/page.tsx`) : ajouter la forme juridique, le numéro RCCM, le siège exact et le nom du responsable de publication, et vérifier l'hébergeur.
7. **Textes** : les textes de présentation, valeurs, prestations, formules, phases et FAQ sont des propositions rédigées à partir de l'activité des pôles. Les relire et les ajuster dans les fichiers `app/*/page.tsx`. Les domaines hors entretien n'ont qu'une description courte, à compléter.

## Agents IA

Le site se décrit aux moteurs de recherche et aux assistants d'IA :

- **JSON-LD** (schema.org) sur chaque page : `Organization` pour le groupe (avec ses pages Facebook en `sameAs`), `LocalBusiness` pour chaque pôle et ses prestations, `WebSite`, `WebPage` et `FAQPage` (`lib/schema.ts`).
- **llms.txt** et une **version Markdown** de chaque page (`/index.md`, `/groupe.md`…), servie aussi à la place du HTML quand le client envoie `Accept: text/markdown`. Les textes Markdown résument ceux des pages : les mettre à jour dans `lib/markdown.ts` quand une page change.
- **En-tête `Link`** sur chaque page, vers sa version Markdown, `llms.txt` et la carte du serveur MCP.
- **Outils pour agents** : `get_contact_info`, `list_services` et `prepare_quote_request` (prépare une demande de devis et renvoie les liens WhatsApp / e-mail, sans rien envoyer). Ils sont proposés dans le navigateur par **WebMCP** (`navigator.modelContext`, et le formulaire de devis est annoté `toolname="request_quote"`), et par un **serveur MCP** sur `/mcp/`, décrit par `/.well-known/mcp/server-card.json`.
- **robots.txt** déclare `Content-Signal: search=yes, ai-input=yes, ai-train=no` : indexation et réponses des IA autorisées, entraînement de modèles refusé. Pour changer ce choix : `app/robots.txt/route.ts`.

Selon l'hébergement :

- **Hostinger (Node.js)** : tout fonctionne, y compris le serveur MCP. Les en-têtes `Link` et la négociation Markdown viennent de `next.config.ts`. Pour reproduire ce mode en local : `NEXT_OUTPUT=standalone npm run build`.
- **Export statique** (dossier `out/`) : le serveur MCP n'existe pas (il faut un serveur Node.js) ; les en-têtes et la négociation Markdown viennent de `.htaccess` (Apache / LiteSpeed). La compilation affiche alors un avertissement sans conséquence : « Specified "headers" will not automatically work with "output: export" ».

## Formulaire de devis

Le site n'a pas de serveur : le formulaire de la page Contact prépare un message récapitulatif et l'ouvre dans **WhatsApp** (vers le numéro du pôle choisi) ou dans la **messagerie e-mail** du visiteur. Le visiteur n'a plus qu'à appuyer sur « Envoyer ». Si le navigateur bloque l'ouverture, un lien de secours s'affiche.

Le pôle peut être présélectionné par lien : `/contact/?pole=tapis-clean`, `ag-nettoyage`, `fin-de-chantier`, `plusieurs` (plusieurs pôles) ou `autre` (autre domaine du groupe).
