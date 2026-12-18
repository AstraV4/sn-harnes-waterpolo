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
 *  - FORM_ENDPOINT (Formspree, Getform, ou le back-office du club) ;
 *  - les photos d'illustration (public/photos), qui ne montrent pas le club.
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
  { value: 2, label: 'équipes seniors', note: 'une masculine, une féminine' },
  { value: 14, label: 'séances par semaine', note: 'bassin Marius-Leclercq' },
]

export const TEAMS_FILTER = [
  { id: 'tous', label: 'Tous', long: 'Toutes les équipes' },
  { id: 'hommes', label: 'Hommes', long: 'Seniors hommes' },
  { id: 'femmes', label: 'Femmes', long: 'Seniors femmes' },
  { id: 'jeunes', label: 'Jeunes', long: 'Jeunes' },
]

// date ISO avec fuseau ; home: true = à domicile ; score: [Harnes, Adversaire] si joué
export const MATCHES = [
  // Seniors femmes — Nationale 1 féminine
  { team: 'femmes', comp: 'Nationale 1 F', date: '2026-11-21T19:00:00+01:00', home: true, opponent: 'Tourcoing', score: [11, 8] },
  { team: 'femmes', comp: 'Nationale 1 F', date: '2026-11-29T16:30:00+01:00', home: false, opponent: 'Reims', score: [7, 9] },
  { team: 'femmes', comp: 'Nationale 1 F', date: '2026-12-12T19:00:00+01:00', home: true, opponent: 'Rouen', score: [13, 10] },
  { team: 'femmes', comp: 'Nationale 1 F', date: '2027-01-16T19:00:00+01:00', home: true, opponent: 'Amiens' },
  { team: 'femmes', comp: 'Nationale 1 F', date: '2027-01-24T15:00:00+01:00', home: false, opponent: 'Strasbourg' },
  { team: 'femmes', comp: 'Nationale 1 F', date: '2027-02-06T19:00:00+01:00', home: true, opponent: 'Metz' },
  // Seniors hommes — équipe première
  { team: 'hommes', comp: 'Nationale 3 M', date: '2026-11-22T17:00:00+01:00', home: false, opponent: 'Douai', score: [9, 9] },
  { team: 'hommes', comp: 'Nationale 3 M', date: '2026-12-06T20:00:00+01:00', home: true, opponent: 'Valenciennes', score: [12, 7] },
  { team: 'hommes', comp: 'Nationale 3 M', date: '2026-12-13T18:00:00+01:00', home: false, opponent: 'Dunkerque', score: [8, 10] },
  { team: 'hommes', comp: 'Nationale 3 M', date: '2027-01-09T20:00:00+01:00', home: true, opponent: 'Arras' },
  { team: 'hommes', comp: 'Nationale 3 M', date: '2027-01-23T18:30:00+01:00', home: false, opponent: 'Beauvais' },
  { team: 'hommes', comp: 'Nationale 3 M', date: '2027-01-30T20:00:00+01:00', home: true, opponent: 'Calais' },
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
    text: 'Le même bassin accueille les seniors en championnat et l’enfant qui découvre le ballon. Chacun a sa ligne d’eau.',
  },
  {
    title: 'Harnes dans le maillot',
    text: 'Bénévoles, parents, anciens joueurs : le club tient parce que la ville vient au bord du bassin.',
  },
]

export const TEAMS = [
  {
    id: 'ecole',
    tag: '7 – 11 ans · mixte',
    title: 'École de water-polo',
    text: 'Aisance dans l’eau, premiers ballons, premiers matchs en mini-polo. Savoir nager 25 m suffit pour commencer.',
    points: ['2 séances par semaine', 'Mini-polo et plateaux régionaux', 'Encadrement diplômé'],
    photo: 'photos/ecole.webp',
  },
  {
    id: 'jeunes',
    tag: 'U13 – U17 · garçons et filles',
    title: 'Jeunes',
    text: 'Technique de nage, tir, placement, puis jeu à effectif complet. Les meilleurs rejoignent l’entraînement des seniors.',
    points: ['3 à 4 séances par semaine', 'Championnats régionaux', 'Préparation physique à sec'],
    photo: 'photos/jeunes.webp',
  },
  {
    id: 'hommes',
    tag: '18 ans et + · hommes',
    title: 'Seniors hommes',
    text: 'L’équipe première masculine en championnat, et une section loisirs pour jouer sans pression.',
    points: ['Équipe première en championnat', 'Section loisirs mixte', '4 à 5 séances par semaine'],
    photo: 'photos/hommes.webp',
  },
  {
    id: 'femmes',
    tag: '18 ans et + · femmes',
    title: 'Seniors femmes',
    text: 'L’équipe féminine dispute la Nationale 1 cette saison. Les nouvelles joueuses sont accueillies à tout âge.',
    points: ['Nationale 1 féminine', 'Section loisirs mixte', '4 à 5 séances par semaine'],
    photo: 'photos/femmes.webp',
  },
]

export const SCHEDULE = [
  { group: 'École de water-polo', slots: ['Mercredi 14 h – 15 h 30', 'Samedi 10 h – 11 h 30'] },
  { group: 'Jeunes U13 – U17', slots: ['Lundi, mardi, jeudi 18 h – 19 h 30', 'Samedi 8 h 30 – 10 h'] },
  { group: 'Seniors hommes et femmes', slots: ['Lundi au vendredi 20 h – 22 h'] },
  { group: 'Loisirs mixte', slots: ['Mercredi 20 h 30 – 22 h'] },
]

export const GALLERY = [
  // Photos d'illustration (Wikimedia Commons, voir PHOTO_CREDITS) : à remplacer par celles du club.
  { id: 'attaque', alt: 'Attaque devant la cage adverse, ballon levé', photo: 'photos/g-attaque.webp', span: 'lg:col-span-2 lg:row-span-2' },
  { id: 'gardien', alt: 'Le gardien bras écartés devant sa cage', photo: 'photos/g-gardien.webp', span: 'lg:col-span-1 lg:row-span-1' },
  { id: 'joueuse', alt: 'Une joueuse au bord du bassin, bonnet numéro 7', photo: 'photos/g-joueuse.webp', span: 'lg:col-span-1 lg:row-span-2' },
  { id: 'duel', alt: 'Duel au contact pour le ballon', photo: 'photos/g-duel.webp', span: 'lg:col-span-1 lg:row-span-1' },
  { id: 'cercle', alt: 'L’équipe réunie en cercle dans l’eau, vue du dessus', photo: 'photos/g-cercle.webp', span: 'lg:col-span-2 lg:row-span-1' },
  { id: 'parade', alt: 'Parade du gardien dans une gerbe d’eau', photo: 'photos/g-parade.webp', span: 'lg:col-span-2 lg:row-span-1' },
]

// Photos d'illustration sous licence libre, recadrées et compressées pour le site.
export const PHOTO_CREDITS = [
  {
    author: 'Marie-Lan Nguyen',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:Jastrow',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    source: 'https://commons.wikimedia.org/wiki/Category:Coupe_de_la_Ligue_Emmanuel_Ducher_2014_-_Supported_by_Wikimedia_France',
  },
  {
    author: 'Bidgee',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:Bidgee',
    license: 'CC BY-SA 3.0 AU',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/au/',
    source: 'https://commons.wikimedia.org/wiki/Category:Great_Britain_women%27s_national_water_polo_team',
  },
  {
    author: 'Adam Russell',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:Water_Huddle_(7773598890).jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Water_Huddle_(7773598890).jpg',
  },
]
