# ALPES GROUP — Site vitrine

Site vitrine du groupe ivoirien **ALPES GROUP** (« Services & solutions multiples », Abidjan), actif dans huit domaines : entretien, transport, BTP, immobilier, informatique, commerce, agro-pastoral et événementiel.

Le domaine Entretien est porté par trois pôles phares :

- **Tapis Clean** : lavage professionnel de tapis, moquettes, canapés, salons et matelas ;
- **AG Nettoyage** : nettoyage de bureaux, domiciles, commerces et vitres, en ponctuel ou en contrat d'entretien ;
- **Fin de chantier** : nettoyage et remise en état après travaux (gravats, dépoussiérage, décapage des sols, vitres, livraison).

Site statique (HTML, CSS, JavaScript), sans dépendance ni étape de compilation : il suffit d'ouvrir `index.html` dans un navigateur, ou de déposer le dossier chez n'importe quel hébergeur.

## Pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : hero, atouts, présentation, les trois pôles, les 8 domaines d'activité, méthode, avant/après, points forts, Facebook, FAQ, appel à l'action |
| `groupe.html` | Le groupe : présentation, mission/vision/engagement, organigramme, valeurs |
| `tapis-clean.html` | Pôle 01 Tapis Clean : prestations, types de tapis, procédé en 6 étapes, avant/après |
| `ag-nettoyage.html` | Pôle 02 AG Nettoyage : prestations, types de clients, formules, démarche |
| `fin-de-chantier.html` | Pôle 03 Fin de chantier : prestations, phases d'intervention, types de clients, démarche |
| `contact.html` | Formulaire de devis (envoi par WhatsApp ou e-mail) et coordonnées |

## Structure

```
assets/
  css/style.css        Styles (couleurs et polices dans les variables en tête de fichier)
  js/config.js         Coordonnées : téléphone, WhatsApp, e-mail, adresse, horaires, pages Facebook
  js/main.js           Menu, animations, comparateur avant/après, formulaire de devis
  img/                 Logos SVG, favicon, illustration du tapis, image de partage (og-image.png)
```

Couleurs : bleu roi `#2c4ba6` et or `#c9a24c` pour le groupe (d'après le logo), turquoise pour Tapis Clean, bleu pour AG Nettoyage, orange pour Fin de chantier.

## À compléter avant la mise en ligne

1. **Coordonnées** : modifier `assets/js/config.js`. Le téléphone, le numéro WhatsApp et l'e-mail sont des valeurs provisoires (`+225 00 00 00 00 00`, `contact@example.com`). L'adresse (« Abidjan, Côte d'Ivoire ») et les horaires (« Ouvert 7j/7 », d'après la mention « Toujours ouvert » de la page Facebook) viennent de la page Facebook du groupe. Ces valeurs sont reprises automatiquement sur toutes les pages. Pour que les moteurs de recherche et les visiteurs sans JavaScript voient aussi les bonnes valeurs, remplacer également les textes provisoires dans les fichiers HTML (rechercher `00 00 00 00 00`, `2250000000000` et `contact@example.com`).
2. **Pages Facebook** : `profile.php?id=61593900487984` est la page du groupe ALPES Group, `facebook.com/tapisclean710` celle de Tapis Clean. La page `profile.php?id=61594031379506` est attribuée à AG Nettoyage **sans confirmation** : corriger dans `config.js` et dans les fichiers HTML si nécessaire. Le pôle Fin de chantier n'a pas encore de page : il renvoie vers la page du groupe.
3. **Logos** : le logo du groupe (`assets/img/alpes-mark.svg`, `favicon.svg`) est une version provisoire aux couleurs du logo officiel « AG / ALPES GROUP ». Les logos des pôles (`*-mark.svg`) sont aussi des créations provisoires. Les remplacer par les fichiers officiels (SVG ou PNG) en conservant les mêmes noms, ou adapter les balises `<img>`.
4. **Photos** : le comparateur avant/après utilise une illustration (`assets/img/tapis-motif.svg`). Pour utiliser de vraies photos, déposer par exemple `avant.jpg` et `apres.jpg` dans `assets/img/` puis, dans le bloc `.ba` de `index.html` et `tapis-clean.html`, remplacer la première image par `apres.jpg` et l'image de `.ba__before` par `avant.jpg` (supprimer alors le calque `.ba__dirt` et le filtre CSS `.ba__before img`, qui simulent la saleté).
5. **Textes** : les textes de présentation, valeurs, prestations, formules, phases et FAQ sont des propositions rédigées à partir de l'activité des pôles. Les relire et les ajuster (prestations réellement proposées, délais, zones d'intervention, etc.). Les domaines hors entretien n'ont qu'une description courte, à compléter.
6. **Nom de domaine** : les balises `canonical`, `og:url` et `og:image` utilisent `https://alpes-group.com/`, l'adresse indiquée sur la page Facebook du groupe. La modifier dans chaque page si le site est publié ailleurs.

## Formulaire de devis

Le site n'a pas de serveur : le formulaire de `contact.html` prépare un message récapitulatif et l'ouvre dans **WhatsApp** (vers le numéro de `config.js`) ou dans la **messagerie e-mail** du visiteur. Le visiteur n'a plus qu'à appuyer sur « Envoyer ». Si le navigateur bloque l'ouverture, un lien de secours s'affiche.

Le pôle peut être présélectionné par lien : `contact.html?pole=tapis-clean`, `ag-nettoyage`, `fin-de-chantier`, `plusieurs` (plusieurs pôles) ou `autre` (autre domaine du groupe).

## Mise en ligne

N'importe quel hébergement statique convient : hébergement mutualisé (envoi des fichiers par FTP), GitHub Pages, Netlify ou Vercel. Aucune configuration particulière n'est nécessaire ; la page d'accueil est `index.html`.
