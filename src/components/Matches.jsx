import { useEffect, useState } from 'react'
import { useCalm } from '../lib/motion'
import { AnimatePresence, animate, motion } from 'framer-motion'
import { CalendarPlus, Home, MapPin, Plane, Timer } from 'lucide-react'
import { CLUB, DEMO_DATA, MATCHES, TEAMS_FILTER } from '../data'
import { byDate, dayLabel, downloadIcs, hourLabel, nextHomeMatch, pad, seasonSummary, shortLabel, splitTime, useNow } from '../lib/matches'
import { Reveal, RippleButton, SectionHead } from './ui'

const ease = [0.22, 1, 0.36, 1]

function outcome([a, b]) {
  if (a > b) return { label: 'V', cls: 'bg-neon text-abyss', word: 'Victoire' }
  if (a < b) return { label: 'D', cls: 'bg-white/10 text-white/70', word: 'Défaite' }
  return { label: 'N', cls: 'bg-pool/25 text-pool', word: 'Match nul' }
}

const TEAM_LONG = Object.fromEntries(TEAMS_FILTER.map((t) => [t.id, t.long]))

function Num({ to, delay = 0 }) {
  const reduce = useCalm()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (reduce) return setV(to)
    const c = animate(0, to, { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [to, delay, reduce])
  return <span className="tabular-nums">{v}</span>
}

const FORM_STYLE = {
  V: 'bg-neon text-abyss',
  N: 'bg-pool/30 text-pool',
  D: 'bg-white/10 text-white/60',
}
const FORM_WORD = { V: 'Victoire', N: 'Nul', D: 'Défaite' }

function Summary({ s }) {
  return (
    <div className="relative mt-6 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-[auto_1fr] sm:gap-8">
      <div>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/50">Forme récente</p>
        <ol className="mt-2.5 flex gap-1.5" aria-label="Forme récente, du plus ancien au plus récent">
          {s.form.map(({ r, m }, i) => (
            <motion.li
              key={m.date}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.07, type: 'spring', stiffness: 420, damping: 22 }}
              title={`${FORM_WORD[r]} contre ${m.opponent}, ${m.score[0]}-${m.score[1]}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${FORM_STYLE[r]}`}
            >
              <span aria-hidden="true">{r}</span>
              <span className="sr-only">
                {FORM_WORD[r]} contre {m.opponent}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
      <dl className="grid grid-cols-4 gap-2 text-center sm:grid-cols-6">
        {[
          ['J', s.j, 'Matchs joués'],
          ['V', s.v, 'Victoires'],
          ['N', s.n, 'Nuls'],
          ['D', s.d, 'Défaites'],
          ['BP', s.bp, 'Buts marqués'],
          ['BC', s.bc, 'Buts encaissés'],
        ].map(([k, v, l], i) => (
          <div key={k} className={i > 3 ? 'col-span-2 sm:col-span-1' : ''}>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/45" title={l}>
              <abbr title={l} className="no-underline">
                {k}
              </abbr>
            </dt>
            <dd className="display mt-1 text-3xl not-italic text-white">
              <Num to={v} delay={0.1 + i * 0.05} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Countdown({ match, now, summary }) {
  if (!match)
    return (
      <div className="glass flex h-full flex-col justify-center rounded-3xl p-8">
        <p className="text-white/70">Aucun match à domicile programmé pour l’instant.</p>
      </div>
    )
  const t = splitTime(new Date(match.date) - now)
  return (
    <div className="glass spot relative flex h-full flex-col overflow-hidden rounded-3xl p-6 md:p-8">
      <div className="caustics slow opacity-70" />
      <p className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neon">
        <Timer size={15} /> Prochain match à domicile
      </p>
      <p className="relative mt-5 text-sm text-white/60">
        {TEAM_LONG[match.team]} · {match.comp}
      </p>
      <p className="display relative mt-1 text-[clamp(2.5rem,5vw,4rem)]">
        Harnes <span className="text-white/35">vs</span>
        <br />
        {match.opponent}
      </p>
      <p className="relative mt-3 text-white/75">
        {dayLabel(match.date)} · {hourLabel(match.date)}
      </p>
      {summary?.j > 0 && <Summary s={summary} />}
      <div className="relative mt-auto grid grid-cols-4 gap-2 pt-6" role="timer" aria-live="off">
        {[
          [t.j, 'jours'],
          [t.h, 'heures'],
          [t.m, 'min'],
          [t.s, 'sec'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-2xl border border-white/10 bg-abyss/50 py-3 text-center">
            <span className="display block text-[clamp(2rem,4vw,3.25rem)] not-italic tabular-nums text-white">{pad(v)}</span>
            <span className="text-[0.65rem] uppercase tracking-widest text-white/50">{l}</span>
          </div>
        ))}
      </div>
      <div className="relative mt-5 flex flex-col items-start gap-2">
        <a
          href={CLUB.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-white/70 underline decoration-white/20 underline-offset-4 transition hover:text-neon hover:decoration-neon"
        >
          <MapPin size={15} /> {CLUB.pool}
        </a>
        <RippleButton as="button" type="button" variant="ghost" className="w-full whitespace-nowrap sm:w-auto" onClick={() => downloadIcs(match, CLUB)}>
          <CalendarPlus size={16} /> Ajouter à mon agenda
        </RippleButton>
      </div>
    </div>
  )
}

function Row({ m, i, showTeam }) {
  const played = Boolean(m.score)
  const o = played && outcome(m.score)
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, delay: i * 0.04, ease }}
      className="group grid grid-cols-[3.25rem_1fr_auto] items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3.5 transition hover:border-neon/25 hover:bg-white/[0.06] sm:grid-cols-[4.5rem_1fr_auto] sm:px-5"
    >
      <span className="text-sm leading-tight text-white/60">
        <span className="block font-semibold capitalize text-white">{shortLabel(m.date)}</span>
        {hourLabel(m.date)}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold leading-snug">
          {m.home ? `Harnes – ${m.opponent}` : `${m.opponent} – Harnes`}
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/50">
          {m.home ? <Home size={12} /> : <Plane size={12} />}
          {showTeam && `${TEAM_LONG[m.team]} · `}
          {m.home ? 'Domicile' : 'Extérieur'}
          <span className="hidden sm:inline">· {m.comp}</span>
        </span>
      </span>
      {played ? (
        <span className="flex items-center gap-2.5">
          <span className="display text-2xl not-italic tabular-nums">
            {m.home ? (
              <>
                <Num to={m.score[0]} delay={i * 0.05} />-<Num to={m.score[1]} delay={i * 0.05} />
              </>
            ) : (
              <>
                <Num to={m.score[1]} delay={i * 0.05} />-<Num to={m.score[0]} delay={i * 0.05} />
              </>
            )}
          </span>
          <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${o.cls}`} title={o.word}>
            <span aria-hidden="true">{o.label}</span>
            <span className="sr-only">{o.word}</span>
          </span>
        </span>
      ) : (
        <button
          type="button"
          onClick={() => downloadIcs(m, CLUB)}
          aria-label={`Ajouter ${m.home ? `Harnes – ${m.opponent}` : `${m.opponent} – Harnes`} à mon agenda`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-neon/30 px-3 text-xs font-semibold text-neon transition hover:-translate-y-px hover:border-neon hover:bg-neon/10 active:translate-y-0"
        >
          <CalendarPlus size={14} />
          <span className="hidden sm:inline">Agenda</span>
        </button>
      )}
    </motion.li>
  )
}

export default function Matches() {
  const [team, setTeam] = useState('tous')
  const now = useNow()
  const all = team === 'tous'
  const list = MATCHES.filter((m) => all || m.team === team).sort(byDate)
  const results = list.filter((m) => m.score).reverse().slice(0, all ? 4 : undefined)
  const upcoming = list.filter((m) => !m.score).slice(0, all ? 4 : undefined)
  const next = nextHomeMatch(all ? null : team, now)
  const summary = all ? null : seasonSummary(list)

  return (
    <section id="matchs" aria-labelledby="matchs-title" className="relative py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead index="03" eyebrow="Calendrier & résultats" id="matchs-title" title="Saison" accent="2026-27">
            Les derniers scores et les prochaines rencontres de toutes nos équipes, hommes, femmes et jeunes. Les matchs à domicile se jouent au
            bassin Marius-Leclercq, entrée libre.
          </SectionHead>
          <Reveal>
            <div role="tablist" aria-label="Choisir une équipe" className="glass inline-flex rounded-full p-1.5">
              {TEAMS_FILTER.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={team === f.id}
                  aria-controls="matchs-panel"
                  onClick={() => setTeam(f.id)}
                  className={`relative min-h-11 rounded-full px-4 text-sm font-semibold transition-colors sm:px-5 ${
                    team === f.id ? 'text-abyss' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {team === f.id && (
                    <motion.span
                      layoutId="team-pill"
                      className="absolute inset-0 rounded-full bg-neon"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div id="matchs-panel" role="tabpanel" className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
          <Reveal className="h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={team}
                className="h-full"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease }}
              >
                <Countdown match={next} now={now} summary={summary} />
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1} className="glass spot rounded-3xl p-4 sm:p-6">
            <div className="grid gap-6">
              <div>
                <h3 className="px-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Derniers résultats</h3>
                <ul className="mt-3 space-y-2">
                  <AnimatePresence mode="popLayout">
                    {results.map((m, i) => (
                      <Row key={m.date + m.opponent} m={m} i={i} showTeam={all} />
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
              <div>
                <h3 className="px-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">À venir</h3>
                <ul className="mt-3 space-y-2">
                  <AnimatePresence mode="popLayout">
                    {upcoming.map((m, i) => (
                      <Row key={m.date + m.opponent} m={m} i={i} showTeam={all} />
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
        {DEMO_DATA && (
          <p className="mt-4 text-xs text-white/40">
            Calendrier de démonstration : rencontres et scores à remplacer par le calendrier officiel FFN.
          </p>
        )}
      </div>
    </section>
  )
}
