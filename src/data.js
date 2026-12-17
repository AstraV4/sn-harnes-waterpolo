/*
 * Tout le contenu du site est ici : modifiez ce fichier, pas les composants.
 *
 * VÉRIFIÉ (sources publiques, décembre 2026) :
 *  - SN Harnes figure parmi les clubs engagés en Nationale 1 féminine 2026-2027
 *    (FFN, « Présentation clubs championnats nationaux WP 2026-2027 »).
 *  - Piscine municipale Marius-Leclercq, centre-ville de Harnes (ville-harnes.fr, acceslibre.beta.gouv.fr).
 *
 * À REMPLACER AVANT MISE EN LIGNE (valeurs de démonstration) :
 *  - les chiffres clés, les horaires, les matchs, les scores et les adversaires ;
 *  - l'adresse e-mail (domaine .example) et les liens des réseaux sociaux ;
 *  - FORM_ENDPOINT (Formspree, Getform, ou le back-office du club).
 * Tant que DEMO_DATA vaut true, le calendrier affiche une mention « démonstration ».
 */

export const DEMO_DATA = true

export const CLUB = {
  short: 'SN Harnes',
  name: 'SN Harnes Water-Polo',
  city: 'Harnes',
  region: 'Pas-de-Calais',
  pool: 'Piscine municipale Marius-Leclercq',
  area: 'Centre-ville de Harnes',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Piscine+Marius+Leclercq+Harnes',
  email: 'contact@sn-harnes.example',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'Facebook', url: 'https://www.facebook.com/' },
    { label: 'YouTube', url: 'https://www.youtube.com/' },
  ],
}

// Laisser vide : le formulaire prépare un e-mail. Renseigner une URL : envoi en POST (JSON).
export const FORM_ENDPOINT = ''

export const NAV = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'club', label: 'Le Club' },
  { id: 'equipes', label: 'Équipes' },
  { id: 'matchs', label: 'Calendrier & Résultats' },
  { id: 'rejoindre', label: 'Infos / Rejoindre' },
]

// value: nombre animé ; text: valeur fixe (non animée)
export const STATS = [
  { value: 184, label: 'licenciés cette saison', note: 'de 7 à 58 ans' },
  { value: 9, label: 'équipes engagées', note: 'départemental à national' },
  { text: 'N1', label: 'division de nos féminines', note: 'saison 2026-2027' },
  { value: 14, label: 'séances par semaine', note: 'bassin Marius-Leclercq' },
]

export const TEAMS_FILTER = [
  { id: 'premiere', label: 'Équipe première' },
  { id: 'jeunes', label: 'Jeunes' },
  { id: 'feminines', label: 'Féminines' },
]

// date ISO avec fuseau ; home: true = à domicile ; score: [Harnes, Adversaire] si joué
export const MATCHES = [
  // Féminines — Nationale 1
  { team: 'feminines', comp: 'Nationale 1 F', date: '2026-11-21T19:00:00+01:00', home: true, opponent: 'Tourcoing', score: [11, 8] },
  { team: 'feminines', comp: 'Nationale 1 F', date: '2026-11-29T16:30:00+01:00', home: false, opponent: 'Reims', score: [7, 9] },
  { team: 'feminines', comp: 'Nationale 1 F', date: '2026-12-12T19:00:00+01:00', home: true, opponent: 'Rouen', score: [13, 10] },
  { team: 'feminines', comp: 'Nationale 1 F', date: '2027-01-16T19:00:00+01:00', home: true, opponent: 'Amiens' },
  { team: 'feminines', comp: 'Nationale 1 F', date: '2027-01-24T15:00:00+01:00', home: false, opponent: 'Strasbourg' },
  { team: 'feminines', comp: 'Nationale 1 F', date: '2027-02-06T19:00:00+01:00', home: true, opponent: 'Metz' },
  // Équipe première — masculins
  { team: 'premiere', comp: 'Nationale 3', date: '2026-11-22T17:00:00+01:00', home: false, opponent: 'Douai', score: [9, 9] },
  { team: 'premiere', comp: 'Nationale 3', date: '2026-12-06T20:00:00+01:00', home: true, opponent: 'Valenciennes', score: [12, 7] },
  { team: 'premiere', comp: 'Nationale 3', date: '2026-12-13T18:00:00+01:00', home: false, opponent: 'Dunkerque', score: [8, 10] },
  { team: 'premiere', comp: 'Nationale 3', date: '2027-01-09T20:00:00+01:00', home: true, opponent: 'Arras' },
  { team: 'premiere', comp: 'Nationale 3', date: '2027-01-23T18:30:00+01:00', home: false, opponent: 'Beauvais' },
  { team: 'premiere', comp: 'Nationale 3', date: '2027-01-30T20:00:00+01:00', home: true, opponent: 'Calais' },
  // Jeunes — U15 / U17
  { team: 'jeunes', comp: 'U17 régional', date: '2026-11-28T14:00:00+01:00', home: true, opponent: 'Lens', score: [10, 6] },
  { team: 'jeunes', comp: 'U15 régional', date: '2026-12-05T11:00:00+01:00', home: false, opponent: 'Béthune', score: [5, 7] },
  { team: 'jeunes', comp: 'U17 régional', date: '2026-12-13T14:00:00+01:00', home: true, opponent: 'Lille', score: [8, 8] },
  { team: 'jeunes', comp: 'U15 régional', date: '2027-01-10T11:00:00+01:00', home: true, opponent: 'Liévin' },
  { team: 'jeunes', comp: 'U17 régional', date: '2027-01-17T14:00:00+01:00', home: false, opponent: 'Boulogne-sur-Mer' },
  { team: 'jeunes', comp: 'U15 régional', date: '2027-01-31T11:00:00+01:00', home: true, opponent: 'Hénin-Beaumont' },
]

export const VALUES = [
  {
    title: 'Le collectif d’abord',
    text: 'Sept joueurs dans l’eau, six sur le banc, un seul ballon. On progresse ensemble ou pas du tout.',
  },
  {
    title: 'Exigeant, jamais fermé',
    text: 'Le même bassin accueille la Nationale 1 et l’enfant qui découvre le ballon. Chacun a sa ligne d’eau.',
  },
  {
    title: 'Harnes dans le maillot',
    text: 'Bénévoles, parents, anciens joueurs : le club tient parce que la ville vient au bord du bassin.',
  },
]

export const TEAMS = [
  {
    id: 'ecole',
    tag: '7 – 11 ans',
    title: 'École de water-polo',
    text: 'Aisance dans l’eau, premiers ballons, premiers matchs en mini-polo. Savoir nager 25 m suffit pour commencer.',
    points: ['2 séances par semaine', 'Mini-polo et plateaux régionaux', 'Encadrement diplômé'],
    visual: 'ecole',
  },
  {
    id: 'jeunes',
    tag: 'U13 – U17',
    title: 'Jeunes',
    text: 'Technique de nage, tir, placement, jeu à effectif réduit puis complet. Les meilleurs rejoignent l’entraînement des seniors.',
    points: ['3 à 4 séances par semaine', 'Championnats régionaux', 'Préparation physique à sec'],
    visual: 'jeunes',
  },
  {
    id: 'seniors',
    tag: '18 ans et +',
    title: 'Seniors',
    text: 'L’équipe première, les féminines en Nationale 1 et une section loisirs pour celles et ceux qui veulent jouer sans pression.',
    points: ['Nationale 1 féminine', 'Équipe première masculine', 'Section loisirs mixte'],
    visual: 'seniors',
  },
]

export const SCHEDULE = [
  { group: 'École de water-polo', slots: ['Mercredi 14 h – 15 h 30', 'Samedi 10 h – 11 h 30'] },
  { group: 'Jeunes U13 – U17', slots: ['Lundi, mardi, jeudi 18 h – 19 h 30', 'Samedi 8 h 30 – 10 h'] },
  { group: 'Seniors et Nationale 1', slots: ['Lundi au vendredi 20 h – 22 h'] },
  { group: 'Loisirs mixte', slots: ['Mercredi 20 h 30 – 22 h'] },
]

export const GALLERY = [
  // Remplacer `photo` par le chemin d'une photo du club (ex. '/photos/tir.jpg') : le visuel dessiné disparaît.
  { id: 'tir', alt: 'Une joueuse arme un tir au-dessus de la surface', scene: 'shot', photo: null, span: 'lg:col-span-2 lg:row-span-2' },
  { id: 'but', alt: 'La cage et son filet au ras de l’eau', scene: 'goal', photo: null, span: 'lg:col-span-1 lg:row-span-1' },
  { id: 'bonnets', alt: 'Les bonnets numérotés alignés au bord du bassin', scene: 'caps', photo: null, span: 'lg:col-span-1 lg:row-span-2' },
  { id: 'ballon', alt: 'Le ballon posé sur l’eau, vu de près', scene: 'ball', photo: null, span: 'lg:col-span-1 lg:row-span-1' },
  { id: 'lignes', alt: 'Le bassin vu du dessus, lignes d’eau et reflets', scene: 'lanes', photo: null, span: 'lg:col-span-2 lg:row-span-1' },
  { id: 'equipe', alt: 'L’équipe réunie en cercle avant le coup d’envoi', scene: 'huddle', photo: null, span: 'lg:col-span-2 lg:row-span-1' },
]
