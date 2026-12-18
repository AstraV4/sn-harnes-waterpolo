import { CalendarPlus, ExternalLink, Home, MapPin, Navigation, UserPlus } from 'lucide-react'
import { CLUB, MATCHES } from '../data'
import { byDate, dayLabel, downloadIcs, hourLabel, useNow } from '../lib/matches'
import { Reveal, RippleButton, SectionHead } from './ui'

const vs = (m) => `Harnes – ${m.opponent}`

export default function Join() {
  const now = useNow(60000)
  const home = MATCHES.filter((m) => m.home && !m.venueTbc && !m.score && new Date(m.date) > now)
    .sort(byDate)
    .slice(0, 5)

  return (
    <section id="rejoindre" aria-labelledby="rejoindre-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute -left-60 -top-20 h-[50rem] w-[50rem] bg-[radial-gradient(closest-side,rgb(0_168_232/0.15),transparent)]" />
      <div className="wrap relative">
        <SectionHead id="rejoindre-title" index="05" eyebrow="Infos pratiques" title="Venir au bord" accent="du bassin.">
          Les matchs à domicile des seniors se jouent à la piscine Marius-Leclercq. Pour une inscription, un essai ou les
          horaires d’entraînement, adressez-vous directement au club.
        </SectionHead>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="glass spot rounded-3xl p-5 sm:p-8">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neon">
              <Home size={15} /> Prochains matchs à domicile
            </h3>
            {home.length ? (
              <ul className="mt-5 divide-y divide-white/10">
                {home.map((m) => (
                  <li key={m.date + m.team} className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <p className="display text-2xl sm:text-3xl">{vs(m)}</p>
                      <p className="mt-1 text-sm text-white/60">
                        <span className="capitalize">{dayLabel(m.date)}</span> · {hourLabel(m.date)} · {m.comp}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadIcs(m, CLUB)}
                      aria-label={`Ajouter ${vs(m)} à mon agenda`}
                      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-neon/30 px-3 text-xs font-semibold text-neon transition hover:-translate-y-px hover:border-neon hover:bg-neon/10 active:translate-y-0"
                    >
                      <CalendarPlus size={14} />
                      <span className="hidden sm:inline">Agenda</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-white/65">Pas de match à domicile programmé pour le moment.</p>
            )}
            <a
              href="#matchs"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-neon underline-offset-4 hover:underline"
            >
              Tout le calendrier
            </a>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.08} className="glass spot rounded-3xl p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neon">
                <UserPlus size={15} /> S’inscrire, faire un essai
              </h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Groupes, âges, horaires d’entraînement et tarifs sont fixés chaque saison par le club. Renseignez-vous auprès du
                Sport Nautique de Harnes avant de venir.
              </p>
              <RippleButton href={CLUB.website} target="_blank" rel="noreferrer" className="mt-6">
                <ExternalLink size={16} /> Site du club
              </RippleButton>
            </Reveal>
            <Reveal delay={0.14} className="glass spot relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="caustics slow opacity-60" />
              <h3 className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neon">
                <MapPin size={15} /> Où nous trouver
              </h3>
              <p className="display relative mt-4 text-4xl">{CLUB.pool}</p>
              <p className="relative mt-2 text-white/65">{CLUB.area}</p>
              <RippleButton href={CLUB.mapUrl} target="_blank" rel="noreferrer" variant="ghost" className="relative mt-6">
                <Navigation size={16} /> Voir sur la carte
              </RippleButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
