# Villa Douaisienne — site de promotion

Site Astro statique trilingue (FR / EN / NL) pour la location **Villa Douaisienne**, 112 Rue du Kiosque à Douai (59500) — 5 chambres, 2 salles de douche, jusqu'à 10 voyageurs — avec CTA unique vers l'annonce Airbnb.

## Aperçu rapide

- **Stack** : Astro (static), Tailwind CSS v4, TypeScript, images servies depuis `public/photos/`.
- **Pages** : 1 page longue par locale (`/`, `/en`, `/nl`), 12 sections (hero, faits clés, à propos, galerie filtrée + lightbox clavier, équipements, personas, carte OSM, bon à savoir, avis, FAQ, CTA, footer).
- **SEO** : 4 blocs JSON-LD par page (`LodgingBusiness` + `VacationRental` avec `aggregateRating 4.5 · 13 avis`, `FAQPage`, `BreadcrumbList`, `WebSite`), hreflang FR/EN/NL + x-default, OG/Twitter complets, sitemap avec `lastmod`, meta `geo.*`, préchargement de l'image hero.
- **Accessibilité** : skip-link, focus-visible, `<dialog>` natifs pour les mentions légales, `prefers-reduced-motion` respecté, alt texts localisés.
- **Performance** : zéro JS côté client en dehors du lightbox, du FAQ (`<details>`) et des modales légales. Images `loading="lazy"` + `decoding="async"`, hero préchargée en `fetchpriority="high"`.

## Scripts

```bash
npm install
npm run dev       # http://localhost:4321 (FR par défaut, /en, /nl)
npm run build     # génère dist/ avec sitemap-index.xml + 3 pages statiques
npm run preview   # sert dist/ localement
```

## Où modifier quoi

| Ce que vous voulez changer                        | Fichier                                                      |
| ------------------------------------------------- | ------------------------------------------------------------ |
| Texte FR (titres, accroches, FAQ, mentions, …)    | [src/content/copy/fr.ts](src/content/copy/fr.ts)             |
| Texte EN                                          | [src/content/copy/en.ts](src/content/copy/en.ts)             |
| Texte NL                                          | [src/content/copy/nl.ts](src/content/copy/nl.ts)             |
| URL Airbnb (CTA uniques du site)                  | `AIRBNB_URL` dans [src/content/copy/index.ts](src/content/copy/index.ts) |
| Avis mis en avant                                 | `reviews.quotes` dans chaque fichier locale + bloc `review` dans [src/layouts/Base.astro](src/layouts/Base.astro) |
| Note agrégée (étoiles + nombre d'avis)            | `aggregateRating` dans [src/layouts/Base.astro](src/layouts/Base.astro) |
| Liste des photos & alt texts localisés            | [src/content/photos.ts](src/content/photos.ts)               |
| Fichiers photos eux-mêmes                         | [public/photos/](public/photos/) (voir README du dossier)    |
| Couleurs / polices / ombres                       | [src/styles/globals.css](src/styles/globals.css)             |
| Domaine final (sitemap + canonical + OG)          | `SITE` dans [astro.config.mjs](astro.config.mjs)             |
| Coordonnées GPS de la carte                       | `LAT` / `LON` dans [src/components/LocationMap.astro](src/components/LocationMap.astro) |
| Mentions légales / Confidentialité                | `legal` dans chaque fichier locale (rendu via [src/components/LegalModals.astro](src/components/LegalModals.astro)) |
| Image de partage réseaux sociaux                  | `public/og-image.jpg` (1200×630 px)                          |

## Photos

Les photos vont dans `public/photos/` avec les noms de fichier listés dans [src/content/photos.ts](src/content/photos.ts). Tant qu'un fichier n'est pas présent, un placeholder SVG s'affiche automatiquement — aucun risque de casser le build.

Format recommandé : JPEG, ≥ 1600 px de large, ≤ 400 Ko (optimiser sur squoosh.app).

Les rôles spéciaux sont marqués dans le manifest :

- `hero` → image grand format de la page d'accueil (+ utilisée dans le JSON-LD).
- `about-accent` → image de la section « La maison ».
- `persona-family` / `persona-business` / `persona-friends` → cartes « Pour qui ? ».

Pour remplacer l'une d'elles, changez la propriété `role` dans [src/content/photos.ts](src/content/photos.ts).

## Déploiement (Netlify, gratuit)

1. `git init && git add . && git commit -m "Initial"`
2. Pousser le dépôt sur GitHub (ou GitLab / Bitbucket).
3. Sur Netlify : « Import from Git » → sélectionner le repo → build command `npm run build` → publish directory `dist`.
4. Une fois le domaine final acheté et pointé, mettre à jour `SITE` dans `astro.config.mjs` **et** l'URL du sitemap dans [public/robots.txt](public/robots.txt), puis redéployer.
5. Soumettre `sitemap-index.xml` à Google Search Console + Bing Webmaster Tools et demander l'indexation des 3 URLs (FR / EN / NL).

## Vérifications avant mise en ligne

```bash
npm run build && npm run preview
```

- Ouvrir `/`, `/en`, `/nl` et :
  - Cliquer chaque lien de navigation (anchor scroll).
  - Tester la galerie (filtres de catégorie) + lightbox (clavier : `Esc`, `←`, `→`).
  - Ouvrir chaque modale légale depuis le footer (ESC / clic backdrop pour fermer).
  - Vérifier qu'aucune ressource ne renvoie 404 dans l'onglet Network.
- Valider le JSON-LD : copier le `<head>` → [Rich Results Test](https://search.google.com/test/rich-results). Attendu : `LodgingBusiness`, `FAQPage`, `BreadcrumbList` détectés, sans erreur.
- Lighthouse (mobile) : cible ≥ 95 sur Performance / Accessibility / Best Practices / SEO.
- Vérifier les `hreflang` via [hreflang.org](https://hreflang.org/).

## Ce qui reste à faire avant mise en ligne

- [x] ~~URL Airbnb réelle branchée (`https://www.airbnb.fr/rooms/1541381013615493270`).~~
- [x] ~~Photos de la propriété dans `public/photos/` (13 photos réelles, rôles attribués).~~
- [x] ~~Distances et POI exactes dans la section Emplacement (112 Rue du Kiosque, Douai).~~
- [x] ~~Coordonnées carte géocodées via Nominatim (50.3645860, 3.0775150).~~
- [x] ~~3 avis 5★ de vraie clientèle (David, Tretrika Malala, Mohamed) + `aggregateRating` JSON-LD.~~
- [x] ~~FAQ FR/EN/NL (8 questions, `FAQPage` schema).~~
- [x] ~~Mentions légales & Confidentialité (modales `<dialog>` FR/EN/NL, fermeture ESC/backdrop).~~
- [ ] Image de partage `public/og-image.jpg` (1200×630 px) — une photo appétissante de la maison (salle à manger ou hero).
- [ ] Relire les mentions légales et compléter le nom civil de la propriétaire dans le bloc « Éditeur du site » si souhaité.
- [ ] Acheter un nom de domaine (ex. `villa-douaisienne.fr`) et mettre à jour `SITE` dans `astro.config.mjs` + sitemap dans `public/robots.txt`.
- [ ] Déployer sur Netlify et soumettre le sitemap à Google Search Console + Bing Webmaster Tools.

## À envisager plus tard

- Blog / pages d'inspiration (ex. « Que faire à Douai ce week-end ? ») pour du SEO longue traîne.
- Newsletter ou formulaire de contact (actuellement aucun — tout passe par Airbnb).
- Analytics respectueux de la vie privée (Plausible, Umami) — désactivés pour l'instant pour éviter d'avoir à afficher un bandeau cookies.
- Script de compression d'images au build (plutôt que des JPEGs pré-optimisés) via [`@astrojs/image`](https://docs.astro.build/en/guides/images/) si besoin de plus d'automatisation.
