/*
 * Tout le contenu du site est ici : modifiez ce fichier, pas les composants.
 *
 * SOURCES (vérifiées le 18 décembre 2026) :
 *  - Calendrier 2026-2027 : FFN extraNat, calendrier du club SN HARNES (structure 767)
 *    https://www.extranat.fr/waterpolo/cgi-bin/wp_calendar.php?action=structure&structure=767
 *  - Scores : feuilles de match officielles FFN (feuille_match.php?match_id=…), une par rencontre jouée.
 *  - Nationale 1 féminine 2026-2027 : 6 clubs engagés, SN Harnes n'en fait pas partie (extraNat).
 *  - Piscine Marius-Leclercq, avenue Henri-Barbusse, 62440 Harnes (france-waterpolo.fr, annuaires).
 *
 * À COMPLÉTER PAR LE CLUB : e-mail, réseaux sociaux, horaires d'entraînement, conditions
 * d'inscription, photos (public/photos montre d'autres clubs, à titre d'illustration).
 */

import season from './data/matches.json'

export const MOCKUP = false // true : affiche la mention « maquette » en bas à gauche

export const CLUB = {
  short: 'SN Harnes',
  name: 'Sport Nautique de Harnes',
  city: 'Harnes',
  region: 'Pas-de-Calais',
  pool: 'Piscine Marius-Leclercq',
  area: 'Avenue Henri-Barbusse, 62440 Harnes',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Piscine+Marius-Leclercq+Avenue+Henri+Barbusse+62440+Harnes',
  website: 'http://www.snharnes.fr/waterpolo/',
  ffnUrl: 'https://www.extranat.fr/waterpolo/cgi-bin/wp_calendar.php?action=structure&structure=767',
}

export const NAV = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'club', label: 'Le Club' },
  { id: 'equipes', label: 'Équipes' },
  { id: 'matchs', label: 'Calendrier & Résultats' },
  { id: 'rejoindre', label: 'Infos pratiques' },
]

// value: nombre animé ; text: valeur fixe (non animée)
export const STATS = [
  { text: 'N1', label: 'Nationale 1 masculine', note: '2e division nationale' },
  { value: 3, label: 'équipes en championnat', note: 'N1, N3 et U14 en entente' },
  { value: season.matches.length, label: 'matchs officiels', note: 'saison 2026-2027' },
  { value: 10, label: 'clubs en Nationale 1', note: 'de Marseille à Granville' },
]

export const TEAMS_FILTER = [
  { id: 'tous', label: 'Tous', long: 'Toutes les équipes' },
  { id: 'n1', label: 'N1', long: 'Nationale 1' },
  { id: 'n3', label: 'N3', long: 'Nationale 3' },
  { id: 'u14', label: 'U14', long: 'U14' },
]

/*
 * Rencontres : générées par scripts/update-scores.mjs depuis le calendrier et les feuilles de match FFN
 * (src/data/matches.json, mis à jour chaque jour par GitHub Actions). Ne pas modifier à la main.
 * Champs : date ISO ; home ; score / tab = [Harnes, adversaire] ; venueTbc = lieu à confirmer (entente).
 */
export const MATCHES = season.matches
const fmtUpdated = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })
export const DATA_UPDATED = fmtUpdated.format(new Date(`${season.updated}T12:00:00Z`))

export const VALUES = [
  {
    title: 'Le collectif d’abord',
    text: 'Sept joueurs dans l’eau, six sur le banc, un seul ballon. On progresse ensemble ou pas du tout.',
  },
  {
    title: 'Du national au régional',
    text: 'Le même club aligne une équipe en Nationale 1, une en Nationale 3 et des U14 : chacun joue au niveau qui lui correspond.',
  },
  {
    title: 'Harnes dans le maillot',
    text: 'Bénévoles, parents, anciens joueurs : un club tient parce que la ville vient au bord du bassin.',
  },
]

export const TEAMS = [
  {
    id: 'n1',
    tag: 'Seniors · Nationale 1',
    title: 'Équipe première',
    text: 'L’équipe fanion dispute la Nationale 1 masculine, deuxième division française : dix clubs, de Marseille à Granville.',
    points: ['18 journées de championnat', '9 matchs à domicile', 'Demi-finales N1 au printemps pour les mieux classés'],
    photo: 'photos/hommes.webp',
  },
  {
    id: 'n3',
    tag: 'Seniors · Nationale 3',
    title: 'Nationale 3',
    text: 'La deuxième équipe senior joue la Nationale 3 Hauts-de-France, poule B, contre les clubs de la région.',
    points: ['8 matchs de poule', '4 matchs à domicile', 'Valenciennes, Douai, Saint-Quentin, Grande-Synthe'],
    photo: 'photos/jeunes.webp',
  },
  {
    id: 'u14',
    tag: 'Jeunes · moins de 14 ans',
    title: 'U14',
    text: 'Les U14 jouent en entente avec Lille UC et le CN Roye : trois clubs réunis pour aligner une équipe complète.',
    points: ['Championnat Hauts-de-France U14', '12 matchs dans la saison', 'Entente Harnes – Lille UC – CN Roye'],
    photo: 'photos/ecole.webp',
  },
  {
    id: 'debuter',
    tag: 'Nouveaux joueurs',
    title: 'Débuter',
    text: 'Groupes ouverts, âges, horaires, inscription : le club vous renseigne directement, ces informations changent à chaque saison.',
    points: ['Renseignements auprès du club', 'Entraînements à la piscine Marius-Leclercq'],
    photo: 'photos/femmes.webp',
  },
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
