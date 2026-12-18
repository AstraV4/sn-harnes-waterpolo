import { useEffect, useRef, useState } from 'react'
import { useCalm, useNoScrollFx } from '../lib/motion'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { CalendarDays, MapPin } from 'lucide-react'
import WaterShader from './WaterShader'
import { RippleButton, Waves } from './ui'
import { CLUB, TEAMS_FILTER } from '../data'
import { dayLabel, hourLabel, nextHomeMatch, pad, splitTime, useNow } from '../lib/matches'

const HERO_IMG = 'photos/hero.webp'
const HERO_FOCUS = [0.78, 0.55]

const WORDS = ['nager.', 'défendre.', 'tirer.', 'gagner.']
const ease = [0.22, 1, 0.36, 1]

const BUBBLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  size: 4 + ((i * 7) % 12),
  dur: 9 + ((i * 5) % 11),
  delay: -((i * 3.7) % 14),
}))

function Line({ children, delay, className = '' }) {
  const reduce = useCalm()
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function TitleLines() {
  return (
    <>
      <Line delay={0.35}>L’excellence</Line>
      <Line delay={0.48} className="text-gradient pr-[0.08em]">
        aquatique
      </Line>
      <Line delay={0.61}>à Harnes.</Line>
    </>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = useCalm()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const noScrollFx = useNoScrollFx()
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', noScrollFx ? '0%' : '22%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, noScrollFx ? 1 : 1.12])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, noScrollFx ? 1 : 0])

  const [w, setW] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setW((v) => (v + 1) % WORDS.length), 2600)
    return () => clearInterval(id)
  }, [reduce])

  const now = useNow()
  const next = nextHomeMatch(null, now)
  const t = next ? splitTime(new Date(next.date) - now) : null
  const teamLabel = next && TEAMS_FILTER.find((x) => x.id === next.team)?.long

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { opacity: 0, scale: 1.18, filter: 'blur(14px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.8, ease }}
      >
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        {/* Photo d'illustration (Wikimedia Commons, voir PHOTO_CREDITS) : à remplacer par une photo du club. */}
        <img
          src={HERO_IMG}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[78%_55%] brightness-[.62] saturate-[.8]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-abyss/80 via-abyss/30 to-transparent" />
        <WaterShader key={String(reduce)} calm={reduce} image={HERO_IMG} focus={HERO_FOCUS} />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/30 via-transparent to-abyss" />
      </motion.div>
      </motion.div>
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60%] bg-gradient-to-b from-neon/35 via-pool/10 to-transparent"
          initial={{ opacity: 0.9, y: '-30%' }}
          animate={{ opacity: 0, y: '10%' }}
          transition={{ duration: 2.2, ease }}
        />
      )}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{ left: b.left, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
          />
        ))}
      </div>

      <motion.div style={{ opacity: fade }} className="wrap flex flex-1 flex-col justify-center pb-24 pt-28 md:pb-40 md:pt-32">
        <motion.p
          className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          <span className="inline-block h-px w-8 bg-neon" />
          Club de water-polo · {CLUB.city}, {CLUB.region}
        </motion.p>

        <div className="waterline relative mt-6 self-start">
          <h1 id="hero-title" className="waterline-above display text-[clamp(3.4rem,min(17.5vw,16.5svh),10.5rem)]">
            <TitleLines />
          </h1>
          <div
            aria-hidden="true"
            className="waterline-below submerged display pointer-events-none absolute inset-0 text-[clamp(3.4rem,min(17.5vw,16.5svh),10.5rem)]"
          >
            <TitleLines />
          </div>
          <motion.div
            aria-hidden="true"
            className="waterline-glow pointer-events-none absolute -inset-x-[6vw] inset-y-0 origin-left"
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.95, ease }}
          />
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="underwater" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.004 0.022" numOctaves="1" seed="3">
                {!reduce && (
                  <animate attributeName="baseFrequency" dur="9s" values="0.004 0.022;0.006 0.03;0.004 0.022" repeatCount="indefinite" />
                )}
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" scale="6" />
            </filter>
          </svg>
        </div>

        <motion.div
          className="mt-8 flex max-w-xl flex-col gap-8 md:mt-10"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
        >
          <p className="text-lg leading-relaxed text-white/75 md:text-xl">
            Garçons et filles, hommes et femmes : de l’école de water-polo aux championnats seniors, un seul club pour apprendre à{' '}
            <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom font-semibold text-neon">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={WORDS[w]}
                  className="inline-block"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  {WORDS[w]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <RippleButton href="#matchs">
              <CalendarDays size={18} /> Voir les prochains matchs
            </RippleButton>
            <RippleButton href="#rejoindre" variant="ghost">
              Réserver un essai gratuit
            </RippleButton>
          </div>
        </motion.div>
      </motion.div>

      {next && (
        <motion.a
          href="#matchs"
          className="glass group absolute bottom-28 right-[max(1.25rem,calc((100vw-78rem)/2))] hidden w-[22rem] rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-neon/40 lg:block"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease }}
        >
          <p className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Prochain match à domicile
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
            </span>
          </p>
          <p className="display mt-3 text-3xl not-italic">
            Harnes <span className="text-white/40">–</span> {next.opponent}
          </p>
          <p className="mt-1 text-sm text-white/65">
            {teamLabel} · {dayLabel(next.date)} · {hourLabel(next.date)}
          </p>
          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            {[
              [t.j, 'jours'],
              [t.h, 'h'],
              [t.m, 'min'],
              [t.s, 's'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-white/5 py-2">
                <span className="display block text-3xl not-italic tabular-nums text-neon">{pad(v)}</span>
                <span className="text-[0.65rem] uppercase tracking-widest text-white/50">{l}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-white/55">
            <MapPin size={13} /> {CLUB.pool}
          </p>
        </motion.a>
      )}


      <Waves />
    </section>
  )
}
