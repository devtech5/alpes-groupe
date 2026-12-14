# ALPES GROUP — Site vitrine

Site vitrine du groupe multiservices **ALPES GROUP** et de ses deux pôles :

- **Tapis Clean** : lavage professionnel de tapis, moquettes, canapés, salons et matelas ;
- **AG Nettoyage** : nettoyage de bureaux, domiciles, vitres, fins de chantier et contrats d'entretien.

Site statique (HTML, CSS, JavaScript), sans dépendance ni étape de compilation : il suffit d'ouvrir `index.html` dans un navigateur, ou de déposer le dossier chez n'importe quel hébergeur.

## Pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : hero, atouts, présentation, les deux pôles, méthode, avant/après, points forts, Facebook, FAQ, appel à l'action |
| `groupe.html` | Le groupe : présentation, mission/vision/engagement, organigramme, valeurs |
| `tapis-clean.html` | Pôle Tapis Clean : prestations, types de tapis, procédé en 6 étapes, avant/après |
| `ag-nettoyage.html` | Pôle AG Nettoyage : prestations, types de clients, formules, démarche |
| `contact.html` | Formulaire de devis (envoi par WhatsApp ou e-mail) et coordonnées |

## Structure

```
assets/
  css/style.css        Styles (couleurs et polices dans les variables en tête de fichier)
  js/config.js         Coordonnées : téléphone, WhatsApp, e-mail, adresse, horaires, pages Facebook
  js/main.js           Menu, animations, comparateur avant/après, formulaire de devis
  img/                 Logos SVG, favicon, illustration du tapis, image de partage (og-image.png)
```

## À compléter avant la mise en ligne

1. **Coordonnées** : modifier `assets/js/config.js`. Le téléphone, le numéro WhatsApp et l'e-mail sont des valeurs provisoires (`+225 00 00 00 00 00`, `contact@example.com`). L'adresse (« Abidjan, Côte d'Ivoire ») et les horaires sont à confirmer. Ces valeurs sont reprises automatiquement sur toutes les pages. Pour que les moteurs de recherche et les visiteurs sans JavaScript voient aussi les bonnes valeurs, remplacer également les textes provisoires dans les fichiers HTML (rechercher `00 00 00 00 00`, `2250000000000` et `contact@example.com`).
2. **Pages Facebook** : la page `facebook.com/tapisclean710` est attribuée à Tapis Clean et la page `profile.php?id=61594031379506` à AG Nettoyage. Inverser ou corriger dans `config.js` et dans les fichiers HTML si nécessaire.
3. **Logos** : les logos du groupe et des pôles (`assets/img/*-mark.svg`) sont des créations provisoires. Les remplacer par les logos officiels en conservant les mêmes noms de fichiers.
4. **Photos** : le comparateur avant/après utilise une illustration (`assets/img/tapis-motif.svg`). Pour utiliser de vraies photos, déposer par exemple `avant.jpg` et `apres.jpg` dans `assets/img/` puis, dans le bloc `.ba` de `index.html` et `tapis-clean.html`, remplacer la première image par `apres.jpg` et l'image de `.ba__before` par `avant.jpg` (supprimer alors le calque `.ba__dirt` et le filtre CSS `.ba__before img`, qui simulent la saleté).
5. **Textes** : les textes de présentation, valeurs, prestations, formules et FAQ sont des propositions rédigées à partir de l'activité des deux pôles. Les relire et les ajuster (prestations réellement proposées, collecte à domicile ou non, délais, zones d'intervention, etc.).
6. **Partage sur les réseaux** : une fois le nom de domaine connu, remplacer dans chaque page `content="assets/img/og-image.png"` par l'adresse complète (par exemple `https://www.mon-domaine.com/assets/img/og-image.png`).

## Formulaire de devis

Le site n'a pas de serveur : le formulaire de `contact.html` prépare un message récapitulatif et l'ouvre dans **WhatsApp** (vers le numéro de `config.js`) ou dans la **messagerie e-mail** du visiteur. Le visiteur n'a plus qu'à appuyer sur « Envoyer ».

Le pôle peut être présélectionné par lien : `contact.html?pole=tapis-clean`, `contact.html?pole=ag-nettoyage` ou `contact.html?pole=les-deux`.

## Mise en ligne

N'importe quel hébergement statique convient : hébergement mutualisé (envoi des fichiers par FTP), GitHub Pages, Netlify ou Vercel. Aucune configuration particulière n'est nécessaire ; la page d'accueil est `index.html`.
