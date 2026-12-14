# PROLUXIA Cameroun — Plateforme Web Officielle (Refonte)

Plateforme web bilingue (FR / EN) dédiée à **PROLUXIA Cameroun (GROUP PROLUXIA SARL)** : résidences sélectionnées, mobilité avec chauffeur VIP et conciergerie privée à Yaoundé, Douala et Kribi.

Toutes les demandes commerciales et réservations sont centralisées vers le numéro WhatsApp officiel **+237 6 52 68 78 40** (`https://wa.me/237652687840`) via la fonction centralisée `buildWhatsAppUrl` dans `src/lib/whatsapp.ts`.

---

## Stack technique

- **React 19** + **TypeScript** (`strict` / Vite)
- **React Router DOM** (navigation SPA avec découpage par route via `React.lazy`)
- **Tailwind CSS v4**
- **Lucide React** (icônes d'interface)
- **Motion** (`motion/react`, respectant `prefers-reduced-motion`)

---

## Installation & Développement local

```bash
npm install
npm run dev
```

L'application démarre sur `http://localhost:3000`.

### Scripts utiles

- `npm run lint` : vérification TypeScript (`tsc --noEmit`)
- `npm run build` : build de production dans `dist/`
- `npm run preview` : aperçu local du build de production

---

## Déploiement (Cloudflare Pages, Vercel, Netlify)

Le projet est prêt pour un déploiement statique SPA :

- **Cloudflare Pages / Netlify** : Build command `npm run build`, output directory `dist`. Le fichier `public/_redirects` redirige toutes les routes (`/residences/...`, `/vehicules/...`, etc.) vers `/index.html`.
- **Vercel** : Le fichier `vercel.json` gère les réécritures SPA vers `/index.html`.

---

## Gestion du catalogue et des contenus

Les données sont centralisées et typées dans `src/data/` :

### 1. Modifier ou masquer une résidence (`src/data/residences.ts`)
- Chaque entrée possède un `id`, un `slug` unique et un champ booléen `visible`.
- Pour masquer une résidence sans la supprimer, passez `visible: false`.
- Pour remplacer les visuels de démonstration par les photographies officielles de PROLUXIA, placez vos images WebP/JPG dans `public/images/` (ou `src/assets/images/`) et mettez à jour `src/data/media.ts` en passant `isDemoVisual: false`.

### 2. Modifier ou ajouter un véhicule (`src/data/vehicles.ts`)
- Ajoutez ou modifiez un objet dans le tableau `vehicles` (marque, catégorie, nombre de places, tarif journalier en FCFA avec chauffeur inclus, équipements).
- Passez `visible: false` pour retirer temporairement un véhicule du catalogue.

### 3. Ajouter une prestation de conciergerie (`src/data/concierge.ts`)
- Ajoutez un objet `ConciergeService` avec `slug` unique, catégorie (`intendance`, `aeroport`, `protocole`), libellé tarifaire et avantages bilingues.

### 4. Modifier les coordonnées ou le numéro WhatsApp (`src/config/site.ts`)
- Modifiez `WHATSAPP_NUMBER` et `siteConfig.contact` dans `src/config/site.ts`. Aucun autre fichier ne code le numéro en dur.

---

## Informations commerciales et contenus restant à valider avant mise en ligne

1. **Photographies officielles** : les visuels actuellement affichés sont des visuels éditoriaux de démonstration (`isDemoVisual: true` dans `src/data/media.ts`), à remplacer par les photographies réelles de chaque résidence (*Nandi's Home*, *Résidence Molière*, *Eden Z*, *Chic Africa*) et de la flotte PROLUXIA.
2. **Fiche Chic Africa** : nombre exact de chambres, salles de bain et capacité d'accueil à renseigner dans `src/data/residences.ts` (actuellement indiqués « Sur confirmation »).
3. **Mentions légales (`src/pages/LegalPage.tsx`)** : compléter le numéro RCCM, le NIU, l'adresse exacte du siège social au Cameroun et les coordonnées de l'hébergeur.
4. **Réseaux sociaux** : renseigner les URLs officielles vérifiées (Instagram, Facebook, TikTok, LinkedIn) dans `siteConfig.verifiedSocials` (`src/config/site.ts`) pour les afficher dans le pied de page.
5. **Horaires exacts des bureaux** : valider le libellé d'horaires dans `src/config/site.ts`.

---

## Rapport des vérifications exécutées

- `npm run lint` (`tsc --noEmit` en mode strict) : réussi sans erreur.
- `npm run build` (`vite build`) : réussi sans erreur.
- `npx tsx scripts/verify-core.ts` : validation unitaire réussie (intégrité du catalogue 4 résidences / 8 véhicules / 5 prestations, encodage `buildWhatsAppUrl` sur `+237 6 52 68 78 40`, calcul des nuits, formatage FCFA, validations des formulaires).
- Vérification statique `grep` : aucun lien `href="#"`, aucun `lorem ipsum`.
- Tests E2E navigateur (Playwright) aux largeurs 320 px à 1920 px : non exécutés automatiquement dans cet environnement (à exécuter avant mise en production).

