import { ArrowUpRight, Globe, MapPin } from 'lucide-react'
import { CLUB, NAV, PHOTO_CREDITS } from '../data'
import { setCalm, useCalm } from '../lib/motion'
import { Waves, Wordmark } from './ui'

export default function Footer() {
  const calm = useCalm()
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/10 bg-[#010712] pt-20">
      <div className="wrap grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs leading-relaxed text-white/60">
            Section water-polo du Sport Nautique de Harnes, affilié à la Fédération française de natation. Nationale 1
            masculine, Nationale 3 et U14 en entente.
          </p>
        </div>
        <nav aria-label="Liens rapides">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Liens rapides</h2>
          <ul className="mt-4 space-y-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="inline-flex min-h-11 items-center text-white/75 transition hover:text-neon">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Sources officielles</h2>
          <ul className="mt-4 space-y-1">
            {[
              ['Calendrier FFN', CLUB.ffnUrl],
              ['Site du club', CLUB.website],
            ].map(([l, url]) => (
              <li key={l}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-white/75 transition hover:text-neon"
                >
                  {l}
                  <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Contact</h2>
          <ul className="mt-4 space-y-1 text-white/75">
            <li>
              <a href={CLUB.website} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 transition hover:text-neon">
                <Globe size={15} /> snharnes.fr
              </a>
            </li>
            <li>
              <a href={CLUB.mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 transition hover:text-neon">
                <MapPin size={15} /> {CLUB.pool}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative">
        <p
          aria-hidden="true"
          className="display pointer-events-none select-none text-center text-[clamp(5rem,22vw,20rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,.25)]"
        >
          SN Harnes
        </p>
        <Waves color="#010712" className="opacity-80" />
      </div>

      <div className="wrap flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/45 lg:flex-row lg:items-center lg:justify-between">
        <p>© {new Date().getFullYear()} {CLUB.name}. Tous droits réservés.</p>
        <p className="max-w-2xl leading-relaxed">
          Photos d’illustration :{' '}
          {PHOTO_CREDITS.map((c, i) => (
            <span key={c.author}>
              <a href={c.source} target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-neon">
                {c.author}
              </a>{' '}
              (
              <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-neon">
                {c.license}
              </a>
              ){i < PHOTO_CREDITS.length - 1 ? ', ' : ''}
            </span>
          ))}
          , via Wikimedia Commons, recadrées.
        </p>
        <button
          type="button"
          onClick={() => setCalm(!calm)}
          aria-pressed={calm}
          className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-white/15 px-4 text-white/70 transition hover:border-neon/50 hover:text-neon lg:self-auto"
        >
          <span className={`h-2 w-2 rounded-full ${calm ? 'bg-white/40' : 'bg-neon'}`} aria-hidden="true" />
          Animations : {calm ? 'réduites' : 'activées'}
        </button>
      </div>
    </footer>
  )
}
