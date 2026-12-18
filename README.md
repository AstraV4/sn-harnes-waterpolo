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

Tant que `MOCKUP` vaut `true` dans `src/data.js`, un bandeau « Maquette · photos
d'illustration » s'affiche en bas de page.

## Modifier le contenu

Tout le contenu se trouve dans `src/data.js` : chiffres clés, matchs et scores, équipes,
galerie, liens. Le bilan de saison et la forme récente se calculent seuls à partir des matchs.

**Données réelles (vérifiées le 18 décembre 2026) :**

- calendrier 2026-2027 du club sur FFN extraNat (structure 767) : Nationale 1 masculine,
  Nationale 3 Hauts-de-France poule B, U14 Hauts-de-France en entente avec Lille UC et CN Roye ;
- scores relevés sur les feuilles de match officielles FFN ;
- piscine Marius-Leclercq, avenue Henri-Barbusse, 62440 Harnes.

Le club n'a pas d'équipe engagée en Nationale 1 féminine 2026-2027 (6 clubs, extraNat).

**Scores automatiques :** deux fois par jour, GitHub Actions lance `npm run scores`
(`scripts/update-scores.mjs`). Le script lit le calendrier FFN du club et la feuille de match
de chaque rencontre jouée, écrit `src/data/matches.json`, l'enregistre puis republie le site.
Lancer à la main : onglet Actions → « Publier sur GitHub Pages » → Run workflow.
En local : `npm run scores` (nécessite `pdftotext`, paquet poppler-utils).
Si la FFN change le format de ses pages, le script garde les dernières données et l'indique
dans le journal de l'action ; il faudra alors adapter le script.

**À fournir par le club :** e-mail de contact, réseaux sociaux, horaires d'entraînement,
conditions d'inscription et photos du club (celles de `public/photos/` montrent d'autres
clubs, sous licence libre, à titre d'illustration).

## Structure

- `src/components/Hero.jsx` — hero, ligne de surface sur le titre, fond WebGL (`WaterShader.jsx`)
- `src/components/Matches.jsx` — calendrier filtrable, compte à rebours, bilan, export .ics
- `src/components/Gallery.jsx` — grille bento et visionneuse plein écran
- `src/components/Flow.jsx` — barre de progression, bandeau défilant, lumière d'ambiance
- `src/components/Join.jsx` — prochains matchs à domicile, inscription, accès
