# SN Harnes Water-Polo — site web

Site one-page du club de water-polo de Harnes (Pas-de-Calais).
React 19 · Vite · Tailwind CSS 4 · Framer Motion · Lucide.

## Lancer le projet

```bash
npm install
npm run dev            # développement
npm run build          # site de production dans dist/
npm run build:preview  # aperçu autonome en un seul fichier HTML (preview/index.html)
```

## Mise en ligne

Chaque envoi sur `main` publie le site sur GitHub Pages (`.github/workflows/deploy.yml`) :
https://astrav4.github.io/sn-harnes-waterpolo/

Tant que `DEMO_DATA` vaut `true` dans `src/data.js`, un bandeau « Maquette · données de
démonstration » s'affiche en bas de page.

## Modifier le contenu

Tout le contenu se trouve dans `src/data.js` : chiffres clés, matchs et scores, horaires,
équipes, galerie, contacts. Le bilan de saison et la forme récente se calculent seuls
à partir des matchs.

**Avant la mise en ligne, remplacer les données de démonstration :**

- chiffres clés, horaires, matchs, scores et adversaires (puis `DEMO_DATA = false`) ;
- adresse e-mail (domaine `.example`) et liens des réseaux sociaux ;
- `FORM_ENDPOINT` (Formspree, Getform…) pour que le formulaire envoie vraiment ;
- photos : renseigner le champ `photo` de chaque entrée de `GALLERY` (ex. `/photos/tir.jpg`,
  fichiers dans `public/photos/`) ; les illustrations SVG disparaissent alors.

Informations vérifiées (décembre 2026) : SN Harnes engagé en Nationale 1 féminine 2026-2027
(FFN) ; piscine municipale Marius-Leclercq, centre-ville de Harnes.

## Structure

- `src/components/Hero.jsx` — hero, ligne de surface sur le titre, fond WebGL (`WaterShader.jsx`)
- `src/components/Matches.jsx` — calendrier filtrable, compte à rebours, bilan, export .ics
- `src/components/Gallery.jsx` — grille bento et visionneuse plein écran
- `src/components/Flow.jsx` — barre de progression, bandeau défilant, lumière d'ambiance
- `src/components/Join.jsx` — formulaire d'essai gratuit et infos pratiques
