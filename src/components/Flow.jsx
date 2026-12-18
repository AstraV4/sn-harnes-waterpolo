import { useEffect, useRef, useState } from 'react'
import { useCalm, useNoScrollFx } from '../lib/motion'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

/* Barre de progression de lecture, sous le header */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-pool via-neon to-white will-change-transform"
      style={{ scaleX }}
    />
  )
}

/* Lumière d'ambiance fixe : glisse et change de teinte selon la section affichée */
const MOODS = {
  accueil: { x: '50%', y: '0%', a: 0.00 },
  chiffres: { x: '15%', y: '20%', a: 0.89 },
  club: { x: '85%', y: '30%', a: 0.67 },
  equipes: { x: '20%', y: '70%', a: 0.89 },
  matchs: { x: '80%', y: '15%', a: 0.78 },
  galerie: { x: '50%', y: '90%', a: 1.00 },
  rejoindre: { x: '10%', y: '40%', a: 0.89 },
}

export function Ambient() {
  const [mood, setMood] = useState('accueil')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setMood(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    Object.keys(MOODS).forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  const m = MOODS[mood] ?? MOODS.accueil
  // Dégradé radial (pas de flou) déplacé par transform et estompé par opacité : tout reste sur le GPU
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-abyss">
      <motion.div
        className="absolute left-0 top-0 h-[120vmax] w-[120vmax] will-change-transform"
        style={{ marginLeft: '-60vmax', marginTop: '-60vmax' }}
        initial={false}
        animate={{ x: m.x.replace('%', 'vw'), y: m.y.replace('%', 'vh'), opacity: m.a }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="h-full w-full bg-[radial-gradient(closest-side,rgb(0_190_240/0.18),rgb(0_168_232/0.07)_55%,transparent)]" />
      </motion.div>
    </div>
  )
}

/* Bandeau défilant : deux rangs en sens inverse, accélérés par la vitesse de défilement */
const wrapX = (v) => `${((((v % 50) + 50) % 50) - 50).toFixed(3)}%`

function Row({ items, base, outline, active }) {
  const reduce = useCalm()
  const noScrollFx = useNoScrollFx()
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(vel, [-2000, 0, 2000], [-4, 0, 4], { clamp: false })
  const dir = useRef(1)
  const tx = useTransform(x, wrapX)

  useAnimationFrame((_, dt) => {
    if (reduce || !active.current) return
    const b = noScrollFx ? 0 : boost.get()
    if (b < 0) dir.current = -1
    else if (b > 0) dir.current = 1
    x.set(x.get() + base * dir.current * (1 + Math.abs(b)) * (dt / 1000))
  })

  const content = [...items, ...items]
  return (
    <motion.div className="flex w-max whitespace-nowrap will-change-transform" style={{ x: tx }}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center">
          {content.map((t, i) => (
            <span key={`${k}-${i}`} className="flex items-center">
              <span
                className={`display px-6 text-[clamp(3rem,8vw,7rem)] md:px-10 ${
                  outline ? 'text-transparent [-webkit-text-stroke:1.5px_rgba(0,229,255,.55)]' : 'text-white'
                }`}
              >
                {t}
              </span>
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-neon md:h-9 md:w-9" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <path d="M4 10.3c5 2.4 11 2.4 16 0M8 4.6c1.4 5.6 1.3 10.6-.6 16M16 4.6c-1.4 5.6-1.3 10.6.6 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          ))}
        </div>
      ))}
    </motion.div>
  )
}

export function Marquee() {
  // Le bandeau ne tourne que lorsqu'il est à l'écran
  const box = useRef(null)
  const active = useRef(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (active.current = e.isIntersecting), { rootMargin: '100px 0px' })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={box} aria-hidden="true" className="relative overflow-hidden border-y border-white/10 bg-abyss/80 py-6 md:py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-abyss to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-abyss to-transparent md:w-40" />
      <Row items={['SN Harnes', 'Water-polo', 'Nationale 1 · Nationale 3 · U14']} base={-2.2} active={active} />
      <div className="mt-2 md:mt-3">
        <Row items={['Bassin Marius-Leclercq', 'Pas-de-Calais', 'Harnes']} base={1.8} outline active={active} />
      </div>
    </div>
  )
}
