import { useEffect, useRef, useState } from 'react'
import { useCalm } from '../lib/motion'
import { animate, motion, useInView } from 'framer-motion'

/* Logo : un ballon de water-polo (coutures) posé sur une vague */
export function Logo({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lg-ball" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00E5FF" />
          <stop offset="1" stopColor="#00A8E8" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="27" r="16" fill="none" stroke="url(#lg-ball)" strokeWidth="4" />
      <path
        d="M16.8 22.5c8.5 4.2 21.9 4.2 30.4 0M23 12.8c2.4 9.6 2.2 18.2-1.1 28.4M41 12.8c-2.4 9.6-2.2 18.2 1.1 28.4"
        fill="none"
        stroke="url(#lg-ball)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M6 51c4.7-4.4 9.3-4.4 14 0s9.3 4.4 14 0 9.3-4.4 14 0 7-2.6 10-2.6"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <Logo className="h-9 w-9 shrink-0" />
      <span className="leading-none">
        <span className="display block text-[1.55rem] not-italic tracking-wide">
          SN <span className="text-neon">Harnes</span>
        </span>
        <span className="block pt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-white/55">
          Water-polo
        </span>
      </span>
    </span>
  )
}

/* Bouton avec ondulation aquatique au clic */
export function RippleButton({ as = 'a', variant = 'primary', className = '', children, onClick, ...props }) {
  const [ripples, setRipples] = useState([])
  const Tag = as
  const base =
    'group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-semibold tracking-wide transition duration-300 ease-[var(--ease-water)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-60'
  const styles = {
    primary:
      'bg-neon text-abyss shadow-[0_0_0_1px_rgba(0,229,255,.4),0_10px_40px_-10px_rgba(0,229,255,.7)] hover:shadow-[0_0_0_1px_rgba(0,229,255,.7),0_14px_50px_-8px_rgba(0,229,255,.9)]',
    ghost: 'glass text-white hover:border-neon/50 hover:text-neon',
  }

  function handle(e) {
    const r = e.currentTarget.getBoundingClientRect()
    const size = Math.max(r.width, r.height)
    const id = performance.now()
    setRipples((p) => [...p, { id, x: e.clientX - r.left - size / 2, y: e.clientY - r.top - size / 2, size }])
    setTimeout(() => setRipples((p) => p.filter((x) => x.id !== id)), 750)
    onClick?.(e)
  }

  return (
    <Tag className={`${base} ${styles[variant]} ${className}`} onClick={handle} {...props}>
      {ripples.map((r) => (
        <span key={r.id} className="ripple" style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Tag>
  )
}

/* Révélation au défilement : une seule fois, rien de caché si mouvement réduit */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const reduce = useCalm()
  const M = motion[as]
  if (reduce) return <M className={className}>{children}</M>
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

/* Compteur qui s'incrémente quand il entre à l'écran */
export function Counter({ to, duration = 1.8 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useCalm()
  const [val, setVal] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, duration, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  )
}

export function SectionHead({ id, index, eyebrow, title, accent, children, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal>
        <p className="eyebrow flex items-center gap-3">
          {index && (
            <>
              <span className="tabular-nums text-white/45">{index}</span>
              <span className="h-px w-8 bg-gradient-to-r from-neon to-transparent" aria-hidden="true" />
            </>
          )}
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 id={id} className="display mt-4 text-[clamp(2.75rem,7vw,5.75rem)]">
          {title} {accent && <span className="text-gradient pr-2">{accent}</span>}
        </h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{children}</p>
        </Reveal>
      )}
    </div>
  )
}

/* Vague SVG en boucle : deux périodes côte à côte, translation de -50 % */
export function Waves({ className = '', color = '#020B18' }) {
  const d =
    'M0 40 C 120 10 240 10 360 40 S 600 70 720 40 S 960 10 1080 40 S 1320 70 1440 40 V 100 H 0 Z'
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="wave-move flex w-[200%]" style={{ animationDuration: '14s' }}>
        {[0, 1].map((i) => (
          <svg key={i} viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-16 w-1/2 md:h-24">
            <path d={d} fill="#00A8E8" opacity="0.18" />
          </svg>
        ))}
      </div>
      <div className="wave-move absolute bottom-0 flex w-[200%]" style={{ animationDuration: '9s', animationDirection: 'reverse' }}>
        {[0, 1].map((i) => (
          <svg key={i} viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-12 w-1/2 md:h-16">
            <path d={d} fill={color} />
          </svg>
        ))}
      </div>
    </div>
  )
}
