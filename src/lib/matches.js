import { useEffect, useState } from 'react'
import { MATCHES } from '../data'

export const byDate = (a, b) => new Date(a.date) - new Date(b.date)

export function nextHomeMatch(team, now = Date.now()) {
  return MATCHES.filter((m) => (!team || m.team === team) && m.home && !m.venueTbc && !m.score && new Date(m.date) > now).sort(byDate)[0]
}

export function useNow(interval = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), interval)
    return () => clearInterval(id)
  }, [interval])
  return now
}

export function splitTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { j: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

const fmtDay = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Paris' })
const fmtShort = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', timeZone: 'Europe/Paris' })
const fmtHour = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' })

export const dayLabel = (d) => fmtDay.format(new Date(d))
export const shortLabel = (d) => fmtShort.format(new Date(d)).replace('.', '')
export const hourLabel = (d) => fmtHour.format(new Date(d)).replace(':', ' h ')

export const pad = (n) => String(n).padStart(2, '0')

/* V, D ou N du point de vue de Harnes (les tirs au but départagent un nul) */
export function result(m) {
  const [a, b] = m.tab && m.score[0] === m.score[1] ? m.tab : m.score
  return a > b ? 'V' : a < b ? 'D' : 'N'
}

/* Bilan d'une équipe sur les matchs joués */
export function seasonSummary(list) {
  const played = list.filter((m) => m.score).sort(byDate)
  const s = { j: played.length, v: 0, n: 0, d: 0, bp: 0, bc: 0, form: [] }
  for (const m of played) {
    const [a, b] = m.score
    s.bp += a
    s.bc += b
    const r = result(m)
    s[r.toLowerCase()] += 1
    s.form.push({ r, m })
  }
  s.form = s.form.slice(-5)
  return s
}

/* Fichier agenda (.ics) pour un match : 1 h 30 */
const icsDate = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const icsEscape = (t) => String(t).replace(/([,;\\])/g, '\\$1')

export function downloadIcs(m, club) {
  const start = new Date(m.date)
  const end = new Date(start.getTime() + 90 * 60 * 1000)
  const title = m.home ? `Harnes – ${m.opponent}` : `${m.opponent} – Harnes`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SN Harnes//Calendrier//FR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${icsDate(start)}-${m.team}-${m.opponent.replace(/\W+/g, '')}@sn-harnes`,
    `DTSTAMP:${icsDate(Date.now())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsEscape(`Water-polo · ${title} (${m.comp})`)}`,
    `LOCATION:${icsEscape(m.venueTbc ? 'Lieu à confirmer' : m.home ? `${club.pool}, ${club.area}` : m.opponent)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `sn-harnes-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
