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

1. **Coordonnées** : elles viennent des pages Facebook et se modifient dans `assets/js/config.js`.
   - Tapis Clean : +225 07 67 84 51 47 (téléphone et WhatsApp) ; AG Nettoyage : +225 05 09 28 10 65 (Bingerville) ; e-mail commun : ak.services710@gmail.com.
   - Chaque page de pôle (barre du haut, bouton WhatsApp flottant) utilise le numéro du pôle, et le formulaire de devis envoie la demande au WhatsApp du pôle choisi.
   - Le groupe n'a pas de numéro propre : sur les pages du groupe et de Fin de chantier, et pour les demandes « Plusieurs pôles » ou « Autre domaine », le site affiche les deux numéros et les boutons « WhatsApp » ou « Appeler » proposent de choisir entre Tapis Clean et AG Nettoyage (réglage `contactsGroupe` dans `config.js`).
   - La page Facebook de Tapis Clean affiche son WhatsApp à l'ancien format (+225 67 84 51 47) ; le site utilise le format à 10 chiffres (`2250767845147`). Vérifier que le bouton WhatsApp ouvre bien la bonne discussion.
   - Les numéros sont aussi écrits dans les fichiers HTML (pour les moteurs de recherche et les visiteurs sans JavaScript) : en cas de changement, les remplacer aussi dans les fichiers `.html`.
2. **Pages Facebook** : `profile.php?id=61593900487984` (ALPES Group), `tapisclean710` (Tapis Clean) et `profile.php?id=61594031379506` (AG Nettoyage). Le pôle Fin de chantier n'a pas encore de page : il renvoie vers celle du groupe.
3. **Logos** : les logos de Tapis Clean et d'AG Nettoyage (`assets/img/*-logo.webp`) sont extraits des photos de profil Facebook (360 × 360 px, recadrés en cercle). Pour une meilleure netteté, les remplacer par les fichiers d'origine en conservant les mêmes noms. Le logo du groupe (`alpes-mark.svg`, `favicon.svg`) et celui de Fin de chantier (`fin-de-chantier-mark.svg`) sont des créations provisoires.
4. **Photos** : le comparateur avant/après utilise une illustration (`assets/img/tapis-motif.svg`). Pour utiliser de vraies photos, déposer par exemple `avant.jpg` et `apres.jpg` dans `assets/img/` puis, dans le bloc `.ba` de `index.html` et `tapis-clean.html`, remplacer la première image par `apres.jpg` et l'image de `.ba__before` par `avant.jpg` (supprimer alors le calque `.ba__dirt` et le filtre CSS `.ba__before img`, qui simulent la saleté).
5. **Tarif Tapis Clean** : le site reprend la mention de la page Facebook, « Lavage à 10 000 FCFA, ramassage et livraison gratuits ». Préciser si ce prix dépend de la taille du tapis.
6. **Textes** : les textes de présentation, valeurs, prestations, formules, phases et FAQ sont des propositions rédigées à partir de l'activité des pôles. Les relire et les ajuster (prestations réellement proposées, délais, zones d'intervention, etc.). Les domaines hors entretien n'ont qu'une description courte, à compléter.
7. **Nom de domaine** : les balises `canonical`, `og:url` et `og:image` utilisent `https://alpes-group.com/`, l'adresse indiquée sur la page Facebook du groupe. La modifier dans chaque page si le site est publié ailleurs.

## Formulaire de devis

Le site n'a pas de serveur : le formulaire de `contact.html` prépare un message récapitulatif et l'ouvre dans **WhatsApp** (vers le numéro de `config.js`) ou dans la **messagerie e-mail** du visiteur. Le visiteur n'a plus qu'à appuyer sur « Envoyer ». Si le navigateur bloque l'ouverture, un lien de secours s'affiche.

Le pôle peut être présélectionné par lien : `contact.html?pole=tapis-clean`, `ag-nettoyage`, `fin-de-chantier`, `plusieurs` (plusieurs pôles) ou `autre` (autre domaine du groupe).

## Mise en ligne

N'importe quel hébergement statique convient : hébergement mutualisé (envoi des fichiers par FTP), GitHub Pages, Netlify ou Vercel. Aucune configuration particulière n'est nécessaire ; la page d'accueil est `index.html`.
