/*
 * Met à jour src/data/matches.json depuis le calendrier officiel FFN (extraNat) du SN Harnes.
 *  - calendrier : wp_calendar.php?action=structure&structure=767 (saison en cours)
 *  - scores : feuille de match PDF de chaque rencontre jouée, lue avec pdftotext (poppler-utils)
 * Un score déjà connu n'est pas relu. En cas d'échec, le fichier existant est conservé.
 * Usage : node scripts/update-scores.mjs
 */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BASE = 'https://www.extranat.fr/waterpolo/cgi-bin/'
const STRUCTURE = 767
const OUT = new URL('../src/data/matches.json', import.meta.url)
const UA = 'Mozilla/5.0 (site SN Harnes water-polo; mise a jour du calendrier)'

// Championnat FFN -> équipe du site. Un championnat inconnu est rangé dans « autres ».
const CHAMPS = [
  { test: /nationale 1 masculine/i, team: 'n1', comp: 'Nationale 1 M' },
  { test: /hauts-de-france - nationale 3/i, team: 'n3', comp: 'N3 Hauts-de-France' },
  { test: /hauts-de-france - hdf u14/i, team: 'u14', comp: 'U14 Hauts-de-France' },
]

// Noms d'adversaires lisibles ; sinon le nom FFN est remis en forme.
const NAMES = {
  'MULHOUSE WP': 'Mulhouse',
  'SCN CHOISY LE ROI': 'Choisy-le-Roi',
  'EN TOURCOING 1904-2024': 'Tourcoing',
  'E.N TOURCOING 1904-2024': 'Tourcoing',
  'SAUVETEURS GIVORS': 'Givors',
  'CANARDS ROCHELAIS A A': 'Canards Rochelais',
  'GRANVILLE WATER POLO': 'Granville',
  'CN LIVRY-GARGAN': 'Livry-Gargan',
  'CNR INSEP': 'INSEP',
  'CERCLE DES NAGEURS DE MARSEILLE': 'CN Marseille',
  'PELICAN CLUB DE VALENCIENNES': 'Valenciennes',
  'OLYMPIQUE GRANDE-SYNTHE': 'Grande-Synthe',
  'ST-QUENTIN NATATION': 'Saint-Quentin',
  'DOUAISIS AGGLO WATER-POLO': 'Douaisis',
  'RC ARRAS WATER-POLO': 'Arras',
  'SC LIBELLULE DENAIN': 'Denain',
  'FC LAON': 'Laon',
}

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()

function niceName(raw) {
  const n = raw.replace(/^\*\s*/, '').trim()
  if (NAMES[n]) return NAMES[n]
  return n.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase())
}

/* Heure légale française : UTC+2 entre le dernier dimanche de mars et le dernier dimanche d'octobre */
function parisOffset(y, m, d, h) {
  const lastSunday = (month) => {
    const t = new Date(Date.UTC(y, month + 1, 0))
    return t.getUTCDate() - t.getUTCDay()
  }
  const key = m * 100 + d + h / 100
  const start = 2 * 100 + lastSunday(2) + 0.02
  const end = 9 * 100 + lastSunday(9) + 0.03
  return key >= start && key < end ? '+02:00' : '+01:00'
}

function toIso(label) {
  const m = label.match(/(\d{1,2}) (\p{L}+) (\d{4}) à (\d{1,2})h(\d{2})/u)
  if (!m) return null
  const [, d, mon, y, h, min] = m
  const mi = MONTHS.indexOf(mon.toLowerCase())
  if (mi < 0) return null
  const p = (n) => String(n).padStart(2, '0')
  return `${y}-${p(mi + 1)}-${p(d)}T${p(h)}:${min}:00${parisOffset(+y, mi, +d, +h)}`
}

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } })
      if (r.ok) return r
      console.warn(`HTTP ${r.status} : ${url}`)
    } catch (e) {
      console.warn(`Échec réseau (${e.message}) : ${url}`)
    }
    await sleep(2000 * (i + 1))
  }
  return null
}

/* Liste des rencontres du club sur la page calendrier */
function parseCalendar(html) {
  const out = []
  let champ = null
  const re = /data-championnat_libelle="([^"]+)"|<div name="match"([\s\S]*?)<div class="ffnatation_arbitre">/g
  for (const m of html.matchAll(re)) {
    if (m[1]) {
      champ = decode(m[1])
      continue
    }
    const b = m[2]
    const date = b.match(/journée\[\d+\] - ([^<]+?)\s*</)
    const id = b.match(/match_id=(\d+)/)
    const eq = b.match(/class="ffnatation_equipe">([\s\S]*?)<\/div>/)
    if (!date || !eq) continue
    const teams = [...eq[1].matchAll(/(?:evidence_equipe">|class="equipe"[^>]*>)\s*([^<]+?)\s*</g)].map((x) => decode(x[1]))
    if (teams.length !== 2) continue
    out.push({ champ, label: decode(date[1]), id: id?.[1], teams })
  }
  return out
}

/* Score final d'une feuille de match : [équipe B (1re citée), équipe N] et tirs au but éventuels */
function parseSheet(text) {
  const t = text.replace(/[ \t]+/g, ' ')
  const b = t.match(/RÉSULTAT B (\d+)/)
  const n = t.match(/FINAL : N (\d+)/)
  if (!b || !n) return null
  const fin = [+b[1], +n[1]]
  const periods = [...t.matchAll(/(?:1ère|2e|3e|4e) PÉRIODE (\d+) (\d+)/g)].map((x) => [+x[1], +x[2]])
  if (periods.length === 4) {
    const reg = periods.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0])
    if (reg[0] === reg[1] && (fin[0] !== reg[0] || fin[1] !== reg[1])) {
      return { score: reg, tab: [fin[0] - reg[0], fin[1] - reg[1]] }
    }
  }
  return { score: fin }
}

async function main() {
  let previous = { matches: [] }
  try {
    previous = JSON.parse(readFileSync(OUT, 'utf8'))
  } catch {
    /* premier passage */
  }
  const known = new Map(previous.matches.filter((m) => m.score).map((m) => [m.ffnId, m]))

  const r = await get(`${BASE}wp_calendar.php?action=structure&structure=${STRUCTURE}`)
  if (!r) return console.warn('Calendrier FFN injoignable : fichier inchangé.')
  const cal = parseCalendar(await r.text())
  if (cal.length === 0) return console.warn('Aucune rencontre lue (format FFN modifié ?) : fichier inchangé.')

  const dir = mkdtempSync(join(tmpdir(), 'ffn-'))
  const now = Date.now()
  const matches = []
  let read = 0
  for (const c of cal) {
    const date = toIso(c.label)
    if (!date) {
      console.warn(`Date illisible ignorée : ${c.label}`)
      continue
    }
    const map = CHAMPS.find((x) => x.test.test(c.champ)) || { team: 'autres', comp: c.champ.replace(/^FF Natation - /, '') }
    const home = /HARNES/.test(c.teams[0])
    const harnes = c.teams[home ? 0 : 1]
    const m = {
      ffnId: c.id ?? null,
      team: map.team,
      comp: map.comp,
      date,
      home,
      opponent: niceName(c.teams[home ? 1 : 0]),
    }
    if (home && harnes.startsWith('*')) m.venueTbc = true

    const old = c.id && known.get(c.id)
    if (old) {
      m.score = old.score
      if (old.tab) m.tab = old.tab
    } else if (c.id && new Date(date).getTime() + 2 * 3600e3 < now) {
      const pdf = await get(`${BASE}feuille_match.php?match_id=${c.id}`)
      if (pdf) {
        const f = join(dir, `${c.id}.pdf`)
        writeFileSync(f, Buffer.from(await pdf.arrayBuffer()))
        try {
          const res = parseSheet(execFileSync('pdftotext', ['-layout', f, '-'], { encoding: 'utf8' }))
          if (res) {
            // feuille : 1re équipe = B. Score enregistré du point de vue de Harnes.
            m.score = home ? res.score : [res.score[1], res.score[0]]
            if (res.tab) m.tab = home ? res.tab : [res.tab[1], res.tab[0]]
            read += 1
          }
        } catch (e) {
          console.warn(`Feuille ${c.id} illisible : ${e.message}`)
        }
      }
      await sleep(800)
    }
    matches.push(m)
  }
  rmSync(dir, { recursive: true, force: true })
  matches.sort((a, b) => new Date(a.date) - new Date(b.date))

  const same = JSON.stringify(matches) === JSON.stringify(previous.matches)
  if (same) return console.log(`Aucun changement (${matches.length} rencontres).`)
  const updated = new Date().toISOString().slice(0, 10)
  writeFileSync(OUT, JSON.stringify({ source: 'FFN extraNat', updated, matches }, null, 2) + '\n')
  console.log(`${matches.length} rencontres, ${read} nouveau(x) score(s). Mis à jour le ${updated}.`)
}

main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
