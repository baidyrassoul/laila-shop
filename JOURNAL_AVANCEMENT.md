# Journal d'avancement — Laïla Shop

## Fiche projet

- Nom du site : **Laïla Shop** (graphie retenue : « Laïla », avec le `aï`)
- Dossier : `C:\Users\fatim\OneDrive\Bureau\laila`
- Stack : React + Vite, CSS maison, données produits en local
- Périmètre : boutique de mode féminine — accueil éditorial, catalogue, fiche produit, panier, commande
- Durée prévue : **1 semaine, du 26/11/2026 au 03/12/2026**
- Méthode : une entrée par jour ouvrée, avec ce qui est fait, ce qui reste et les décisions prises

## Recherche préalable (benchmark haut de gamme)

Sources consultées le 26/11/2026 :

- `https://suplex.design/blog/ecommerce-website-design-for-luxury-brands` — principes visuels du luxe, architecture de la fiche produit
- `https://nsinn.io/blogs/luxury-fashion-and-apparel-ecommerce-design-trends-2026` — tendances 2026, « shop the look »
- `https://whymatters.co.uk/blog/luxury-fashion-brand-websites` — analyse de 20 sites de mode (Chanel, Burberry, Loewe, Ganni…)
- `https://redefineweb.com/blog/proven-luxury-fashion-ecommerce-web-design-trends/` — vidéo silencieuse, mouvement du vêtement
- `https://lollypop.design/blog/2026/august/fashion-brand-website-design/` — équilibre éditorial / commerce
- `https://blackandblackcreative.com/blogs/insights/21-of-the-best-ecommerce-product-pages-for-2026` — exemples de PDP (Loewe…)
- `https://the-brandidentity.com/project/akqa-paris-sculpts-ala%C3%AFas-digital-flagship-around-couture-precision` — ALAÏA, grilles, 360°, palette noir/blanc/rouge

Points retenus pour Laïla Shop :

1. **Espace blanc généreux** : 50 à 70 % du premier écran de la fiche produit dédié au visuel, rythme de défilement calme.
2. **Typographie comme voix de marque** : titrage serif éditorial (48–72 px desktop), corps lisible 16–18 px, CTA en casse normale (« Ajouter au panier », jamais « ACHETER MAINTENANT »).
3. **Asymétrie maîtrisée** : alternance grands blocs éditoriaux et grilles produits nettes ; l'accueil raconte une histoire avant de vendre.
4. **Photographie qui remplace le toucher** : matière, porté, détails, contexte de vie. À terme, remplacer les visuels SVG par de vraies photos.
5. **Fiche produit qui rassure** : matière, coupe, tailles, entretien, livraison, retours, pièces assorties.
6. **Sobriété des CTA** : bouton discret, pas de compte à rebours ni de « plus que 2 en stock ».
7. **Un « monde de la marque »** : section Journal / histoire, souvent absente des petites boutiques et très présente chez les grandes maisons.
8. **Service visible** : livraison, retours, contact, guide des tailles dans la navigation ou le pied de page.
9. **Performance** : visuels légers, animations discrètes, objectif LCP < 2 s.

## Décisions de design

- Palette : ivoire `#F7F4EF`, encre `#1C1A17`, accent terracotta `#B4654A`, beige sable `#E8DFD3`.
- Typographie : serif éditorial pour les titres, sans-serif neutre pour le corps ; dégradés et filets fins pour la signature.
- Visuels de départ : illustrations SVG générées en local (silhouettes de vêtements + dégradés), remplaçables facilement par des photos réelles.
- Navigation : Nouveautés, Robes, Manteaux, Accessoires, Journal, Recherche, Panier.

## Planning sur une semaine

| Jour | Date | Objectif |
| --- | --- | --- |
| 1 | 26/11 | Recherche, dossier, socle Vite, journal, structure du projet |
| 2 | 27/11 | Données produits, visuels SVG, page d'accueil |
| 3 | 28/11 | Catalogue, filtres et recherche, fiche produit |
| 4 | 29/11 | Panier et tunnel de commande |
| 5 | 30/11 | Responsive, animations, accessibilité |
| 6 | 01/12 | Build, vérifications, corrections |
| 7 | 02–03/12 | Finitions, contenu réel, validation finale |

## Journal

### 26/11/2026 — Jour 1

- Dossier `laila` créé sur le Bureau (chemin OneDrive Bureau de la session).
- Node `v24.14.1`, npm `11.11.0` confirmés.
- Recherche benchmark effectuée (7 sources), principes consignés ci-dessus.
- Nom validé par l'utilisateur : **Laïla Shop** (`aï`).
- Projet Vite + React initialisé dans le dossier.
- Dépendances installées (`npm install`, 25 paquets, 0 vulnérabilité).
- Données produits créées : 12 pièces (Robes, Manteaux, Hauts, Bas, Accessoires), avec prix, coloris, tailles, histoire, matière et entretien.
- Visuels SVG générés en local (`ProductVisual`) : silhouettes par type de vêtement, trois vues (face, porté, détail), dégradés et signature « Laïla · 2026 ». Aucun lien d'image externe.
- Structure React en place : `App` (navigation, panier persistant via localStorage, favoris, recherche), `Header`, `Footer`, `CartDrawer`, `ProductCard`, et cinq pages.
- Pages livrées : accueil éditorial (hero, catégories, nouveautés, histoire, valeurs, avis), catalogue avec filtres taille/catégorie et tri, fiche produit (galerie, tailles, quantité, accordéons, pièces associées), panier, tunnel de commande avec confirmation, et journal (histoire, lookbook, guide des tailles, services).
- Design CSS complet et responsive (3 paliers : 1200 px, 900 px, 600 px), typographies Cormorant Garamond / DM Sans avec replis système.
- Vérifications : `npm run build` OK (CSS 29 kB, JS 272 kB) et `npm run lint` sans avertissement.
- Point d'étape : la base fonctionnelle est terminée en une journée. Les jours suivants serviront à la qualifier visuellement et à remplacer les visuels SVG par de vraies photos de mode.
- À traiter ensuite : validation du nom exact (« Laïla »), photos réelles, copie finale, optimisation des performances, test sur mobile et vérification du tunnel complet.

### 26/11/2026 — Jour 1 (suite) : passage aux photos réelles

- 18 photographies de mode téléchargées depuis Pexels (licence gratuite, usage commercial autorisé) dans `public/photos/` : une photo par produit, plus `hero`, `editorial`, `journal` et `look1`–`look3`.
- Composant `Visual` créé : affiche la photo locale, avec repli automatique sur l'illustration SVG si le fichier manque. Les vues « porté » et « détail » sont obtenues par cadrage et zoom CSS sur la même photo.
- Intégration faite dans les cartes produits, le panier, le récapitulatif de commande, la galerie produit, le hero, les catégories, l'éditorial et le lookbook du journal.
- Poids total des photos : environ 2,8 Mo, servies en local (aucune dépendance à un service externe à l'exécution).
- Vérifications refaites : `npm run build` OK et `npm run lint` sans avertissement.
- Prochaines actions : regarder le rendu réel (idéalement avec un modèle capable de lire une capture d'écran), ajuster cadrages et couleurs, puis tester le parcours complet sur mobile.

### 26/11/2026 — Jour 1 (suite 2) : audit, corrections et choix « vêtements seuls »

- Audit visuel réalisé sur captures réelles (laptop 1440×900 et mobile 390×844).
- Décision de l'utilisatrice : retirer toutes les photos de mannequins — la boutique vend des vêtements, pas un défilé. Les 18 photos Pexels ont été supprimées (`public/photos/`) et `Visual` rend désormais uniquement les illustrations de vêtements (`ProductVisual`).
- Corrections appliquées :
  - Mobile : barre d'annonce en `flex-wrap`, mentions secondaires masquées sous 600 px, `body { overflow-x: hidden }` ; largeur du document vérifiée à 390 px sans débordement.
  - En-tête : navigation repositionnée en absolu (gauche / droite), logo centré ; plus de collision à 1200, 1280 et 1440 px (mesuré via CDP).
  - Hero : visuel limité à 460 px de large, cadre 4:5, légende « Robe Ariane » visible sur un écran 900 px ; illustration de la robe au lieu d'une photo.
  - Lisibilité : gris `--muted` assombri à `#5C544A`, terracotta texte `#8F4A32`, corps à 16 px, libellés remontés à 9–14 px, liens de pied de page plus contrastés.
  - Polices : chargement via `<link rel="preconnect">` + `display=swap` dans `index.html`, suppression de l'`@import` CSS.
  - Fiche produit : galerie réduite à deux vues (Face, Détail), vignettes sur 2 colonnes.
  - Accessibilité : prise en charge de `prefers-reduced-motion`.
- Vérifications : `npm run lint` sans avertissement, `npm run build` OK (CSS 29,77 kB, JS 271,88 kB), aucune erreur de console, `docScrollW` = largeur d'écran à 390, 1201, 1280 et 1440 px.
- Captures de contrôle : `laila-desktop-900.png`, `laila-mobile-390.png`, `laila-desktop-full-1440.png`, `laila-mobile-390-full.png`.
- Prochaine étape : valider le rendu avec l'utilisatrice, puis peaufiner les illustrations (ombres, matières) et intégrer de vraies photos produits à plat si elle en fournit.

### 26/11/2026 — Jour 1 (suite 3) : rose & blanc, prix en FCFA, Dakar, commande sans compte

- Nouvelle direction artistique validée par l'utilisatrice : rose poudré et blanc. Palette entièrement revue (`--ivory #fbf5f3`, `--paper #fffdfc`, `--ink #2b2225`, `--rose #a85666`, `--rose-strong #7c3b49`, `--rose-light #e8b4bd`, `--blush #f6e4e7`, `--sand #efd9dc`), anciens tons terracotta supprimés. Illustrations recolorées sur la même base.
- Prix convertis en francs CFA : de 12 000 à 75 000 FCFA. `formatPrice` utilise `Intl.NumberFormat('fr-FR')` et affiche « 45 000 FCFA ». La robe Ariane passe en « Rose poudré » (`#C98A94`).
- Localisation Sénégal : accueil, éditorial, journal et pied de page parlent de Dakar ; contact `bonjour@lailashop.sn` ; pied de page « Wave · Orange Money · Paiement à la livraison » et « Fait avec soin à Dakar ».
- Accueil retravaillé : bandeau de réassurance (livraison 24–48 h, Wave/Orange Money, commande sans compte), marquee local, catégories avec les vrais comptes (2 robes, 2 manteaux, 3 accessoires), éditorial « Née à Dakar, pensée pour durer. », valeurs locales et trois témoignages (Dakar, Thiès, Saint-Louis).
- Commande sans compte : aucun mot de passe, e-mail optionnel, téléphone WhatsApp requis, ville/adresse locales (plus de code postal). Confirmation par WhatsApp. Livraison Dakar 2 000 FCFA, express 4 000 FCFA, offerte dès 50 000 FCFA. Paiement Wave, Orange Money ou à la livraison.
- Corrections : le total de commande inclut désormais les frais de livraison (`placeOrder` lisait `subtotal` seul) ; seuil de livraison offerte du panier aligné à 50 000 FCFA ; textes de livraison de la fiche produit et du journal mis à jour.
- Benchmark complémentaire : Magadoya, Denk Mako, Niola Clothier (Dakar) — prix FCFA, Wave/Orange Money, WhatsApp, livraison 24–48 h, commande invitée.
- Vérifications : `npm run lint` sans avertissement, `npm run build` OK (CSS 30,31 kB, JS 273,30 kB), aucun débordement (`docScrollW` = 390/1201/1280/1440), aucune collision d'en-tête, captures accueil et commande en 1440 et 390 px.
- Prochaine étape : retour de l'utilisatrice sur cette direction, puis peaufiner les détails (photos produits à plat si fournies, pages légales) et préparer la mise en ligne.

### 26/11/2026 — Jour 1 (suite 4) : refonte de l'accueil façon grande boutique

- Retour de l'utilisatrice : l'accueil manquait d'accueil. Étude de Skims et de boutiques mode : hero plein écran avec un seul message et une seule action, rangée de catégories juste en dessous, bloc « statement » en gros caractères, grille produits, réassurance.
- Hero refondu : fond dégradé rose poudré plein écran, grand titre « L'allure tranquille. », une phrase, un CTA principal + un lien secondaire, trois preuves (livraison 24–48 h, Wave/OM, sans compte), grande pièce Ariane avec carte détail superposée et sceau « Dakar · 2026 ».
- Sous le hero : quatre tuiles catégories (Robes, Manteaux, Accessoires, Tout voir) avec comptes réels et flèche, puis « Les incontournables » (4 pièces), bloc « Le luxe, c'est la simplicité. », éditorial Dakar, quatre cartes de réassurance, avis avec note 4,9/5.
- Suppression du bandeau défilant et du petit trust strip, remplacés par des sections plus lisibles et plus chaleureuses.
- Responsive revu : hero empilé, catégories en 2×2, titres et cartes adaptés à 390 px.
- Vérifications : lint OK, build OK (CSS 33,05 kB, JS 274,47 kB), captures 1440 et 390 px.
- Prochaine étape : recueillir la réaction, puis ajuster les illustrations (matières, plis) ou intégrer des photos produits à plat si l'utilisatrice en fournit.

### 28/11/2026 — Jour 3 : matière et plis dans les illustrations

- Suite au retour ouvert de l'utilisatrice, choix de travailler les illustrations plutôt que d'attendre des photos produits à plat.
- `ProductVisual` restructuré : silhouettes centralisées dans une table réutilisable, détails séparés du remplissage, identifiants SVG uniques par produit et par vue (plus de collision de dégradés entre cartes).
- Chaque vêtement reçoit désormais un dégradé de tissu propre (clair → base → ombre), une trame fine en diagonale clipsée à la silhouette et une bande de lumière discrète : effet matière sans image externe et sans alourdir le rendu.
- Plis et tombés ajoutés pour la robe, le manteau, la chemise, la jupe, le pantalon, le sac et le foulard ; lignes d'ombre et filets clairs pour suggérer le volume. Le collier reste volontairement épuré.
- Vérifications : `npm run lint` sans avertissement, `npm run build` OK (CSS 33,05 kB, JS 277,03 kB). Captures headless générées en 1440×900 et 390×844 ; le modèle utilisé ne sait pas lire d'images, donc validation visuelle à faire par l'utilisatrice.
- Prochaine étape : retour visuel sur les nouvelles matières, puis pages légales (CGV, mentions légales, confidentialité) et test complet du tunnel sur mobile.

### 28/11/2026 — Jour 3 (suite) : pages légales et cohérence

- Ajout de trois pages informatives accessibles depuis le pied de page : CGV, mentions légales et politique de confidentialité. Elles partagent un composant `Legal` et une navigation par onglets, sans nouvelle dépendance.
- Contenus alignés sur la réalité du site : prix en FCFA, livraison Dakar 24–48 h, seuil de livraison offerte à 50 000 FCFA, Wave/Orange Money/paiement à la livraison, commande sans compte, WhatsApp, retours 14 jours, panier et favoris en `localStorage`, polices chargées via Google Fonts.
- Les champs encore inconnus (immatriculation, adresse postale complète, hébergeur) sont explicitement marqués « à renseigner avant mise en ligne » plutôt qu'inventés.
- Correction de la confirmation de commande : « Total réglé » devient « Total de la commande », ou « Total à la livraison » si le paiement est choisi à la réception.
- Mise à jour du `theme-color` du document vers le rose poudré `#fbf5f3`.
- Vérifications : `npm run lint` sans avertissement, `npm run build` OK (CSS 34,02 kB, JS 282,27 kB).
- Prochaine étape : test manuel du tunnel complet sur mobile, puis intégration d'un vrai numéro WhatsApp et des informations légales définitives avant publication.

### 28/11/2026 — Jour 3 (suite 2) : tunnel complet validé en mobile

- Test automatisé du parcours à 390 × 844 px via Chrome headless et CDP : accueil → catalogue → fiche produit (taille choisie) → panier → commande → confirmation.
- Formulaire rempli avec livraison express et paiement à la livraison : total attendu 49 000 FCFA (45 000 FCFA + 4 000 FCFA), montant affiché identique sur le récapitulatif et la confirmation.
- Confirmation correcte : mention « Total à la livraison », numéro de commande, téléphone WhatsApp et panier vidé en `localStorage`.
- Aucune erreur console, aucune erreur JavaScript relevée. À chaque étape, `document.documentElement.scrollWidth` = 390 px : aucun débordement horizontal.
- Prochaine étape : intégrer le numéro WhatsApp réel, compléter les mentions légales (immatriculation, adresse, hébergeur), puis décider de la mise en ligne.

### 05/12/2026 — Jour 4 : parcours de commande réel via WhatsApp

- Numéro WhatsApp de la boutique intégré : **+221 78 683 24 53**. Toutes les informations de contact sont désormais centralisées dans `src/config.js` (nom, ville, e-mail, numéro) pour ne plus les dupliquer dans le code.
- Nouveau parcours de commande : à la confirmation, un bouton **« Envoyer sur WhatsApp »** ouvre `wa.me` avec un message pré-rempli contenant le numéro de commande, la liste des pièces (taille, quantité, prix), le mode de livraison, le mode de paiement, le total et les coordonnées du client. La commande arrive donc réellement chez la boutique, ce qui était le chaînon manquant.
- `placeOrder` enregistre maintenant le détail des articles et le sous-total dans la commande, pour alimenter le message et éviter toute perte d'information.
- Contacts WhatsApp ajoutés au pied de page (colonne Service + icône dans les réseaux) et sur la page Journal (bouton « Écrire sur WhatsApp »).
- Mentions légales : le contact WhatsApp réel est ajouté à la rubrique « Éditeur du site ».
- Vérifications : `npm run lint` sans avertissement, `npm run build` OK (CSS 34,12 kB, JS 284,47 kB).
- Prochaine étape : compléter les informations légales définitives (immatriculation, adresse postale, hébergeur), décider de l'hébergement (Netlify/Vercel) et tester le lien WhatsApp sur un vrai téléphone.

### 05/12/2026 — Jour 5 : préparation du déploiement et dépôt GitHub

- Choix de l'hébergement : **Vercel**. Ajout de `vercel.json` (framework Vite, build `npm run build`, sortie `dist`, réécriture SPA vers `index.html`).
- SEO prêt pour la mise en ligne : titre, description, canonical, Open Graph et Twitter dans `index.html` ; ajout de `public/robots.txt` ; favicon aligné sur la palette rose poudré.
- Mentions légales ajustées au contexte de Dakar : immatriculation (NINEA/RCCM) indiquée **« en cours »**, hébergeur renseigné (**Vercel Inc.**), date de mise à jour au 5 décembre 2026.
- `README.md` réécrit (stack, scripts, déploiement Vercel, points à finaliser) et ajout du script `npm run deploy` (`vercel --prod`).
- Création du dépôt Git et publication sur GitHub : **https://github.com/baidyrassoul/laila-shop** (public, branche `main`).
- Vérifications : `npm run lint` OK, `npm run build` OK (index 1,95 kB, CSS 34,12 kB, JS 284,47 kB).
- Blocage : le déploiement Vercel nécessite une authentification (`vercel login` ou un token) ; à lancer ensuite via `npm run deploy`.

### 05/12/2026 — Jour 5 (suite) : mise en ligne sur Vercel

- Déploiement en production effectué sur Vercel, projet `laila-shop` (team `agro-sen`).
- **URL en ligne : https://laila-shop.vercel.app** (alias de production ; déploiement initial `laila-shop-f8so7gicg-agro-sen.vercel.app`).
- Dépôt GitHub connecté à Vercel : chaque `git push` sur `main` redéploiera automatiquement.
- Vérifications en ligne : HTML (titre, canonical, Open Graph) correct, assets JS/CSS/favicon/robots en HTTP 200, numéro WhatsApp `221786832453` et lien `wa.me` présents dans le bundle.
- Canonical et `og:url` alignés sur `https://laila-shop.vercel.app/`.
- Reste à faire : tester le tunnel et le bouton WhatsApp sur un vrai téléphone, puis renseigner NINEA/RCCM et l'adresse postale quand disponibles.
