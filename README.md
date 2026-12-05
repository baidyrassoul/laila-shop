# Laïla Shop

Boutique de mode féminine à Dakar — robes, manteaux et accessoires en petite série.
Application **React + Vite**, sans back-end : les produits sont en local et la commande
est confirmée via **WhatsApp**.

**En ligne : https://laila-shop.vercel.app**

## Stack

- React 19 + Vite 8
- CSS maison (palette rose poudré, typographies Cormorant Garamond / DM Sans)
- Données produits locales : `src/data/products.js`
- Contacts et numéro WhatsApp : `src/config.js`

## Développement

```bash
npm install
npm run dev
```

## Production

```bash
npm run build     # génère dist/
npm run preview   # prévisualise le build
npm run lint      # oxlint
```

## Déploiement (Vercel)

Le projet est prêt pour Vercel (voir `vercel.json`).

Première fois en ligne de commande :

```bash
npm i -g vercel
vercel login
vercel --prod
```

Ou via l'interface Vercel : importer le dépôt GitHub, framework **Vite**,
build `npm run build`, dossier de sortie `dist`.

Après le premier déploiement, mets à jour l'URL canonique et `og:url`
dans `index.html` si le domaine diffère de `https://lailashop.vercel.app/`.

## À finaliser avant la mise en ligne définitive

- Renseigner l'immatriculation (NINEA/RCCM) et l'adresse postale complète.
- Remplacer les illustrations SVG par de vraies photos produits (optionnel).
- Tester le tunnel complet et le lien WhatsApp sur un vrai téléphone.
- Vérifier l'URL du site dans `index.html`.

## Structure

```
src/
  config.js            # infos boutique + lien WhatsApp
  data/products.js     # catalogue et format des prix (FCFA)
  components/          # Header, Footer, CartDrawer, icônes, visuels
  pages/               # Home, Catalog, ProductDetail, Checkout, Journal + pages légales
  styles.css           # thème complet et responsive
```
