import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { CLUB, NAV } from '../data'
import { Waves, Wordmark } from './ui'

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/10 bg-[#010712] pt-20">
      <div className="wrap grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs leading-relaxed text-white/60">
            Club de water-polo de Harnes, affilié à la Fédération française de natation. De l’école de water-polo à la
            Nationale 1 féminine.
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
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Nous suivre</h2>
          <ul className="mt-4 space-y-1">
            {CLUB.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-white/75 transition hover:text-neon"
                >
                  {s.label}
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
              <a href={`mailto:${CLUB.email}`} className="inline-flex min-h-11 items-center gap-2 transition hover:text-neon">
                <Mail size={15} /> {CLUB.email}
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
          className="display select-none text-center text-[clamp(5rem,22vw,20rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(0,229,255,.25)]"
        >
          SN Harnes
        </p>
        <Waves color="#010712" className="opacity-80" />
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {CLUB.name}. Tous droits réservés.</p>
        <p>Mentions légales · Politique de confidentialité</p>
      </div>
    </footer>
  )
}
