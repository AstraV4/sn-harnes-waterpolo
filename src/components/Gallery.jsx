import { useCallback, useEffect, useRef, useState } from 'react'
import { useCalm } from '../lib/motion'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALLERY } from '../data'
import Scene from './Scenes'
import { Reveal, SectionHead } from './ui'

const ease = [0.22, 1, 0.36, 1]

function Visual({ g, eager }) {
  return g.photo ? (
    <img src={g.photo} alt={g.alt} loading={eager ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
  ) : (
    <div role="img" aria-label={g.alt} className="h-full w-full">
      <Scene name={g.scene} />
    </div>
  )
}

function Lightbox({ index, dir, onClose, onNav }) {
  const reduce = useCalm()
  const closeRef = useRef(null)
  const g = GALLERY[index]

  const go = useCallback((d) => onNav((index + d + GALLERY.length) % GALLERY.length, d), [index, onNav])

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Tab') {
        // le focus reste dans la visionneuse
        const f = [...document.querySelectorAll('#lightbox button')].filter((b) => b.offsetParent)
        const i = f.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          f.at(-1).focus()
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [go, onClose])

  return (
    <motion.div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Galerie, image ${index + 1} sur ${GALLERY.length}`}
      className="fixed inset-0 z-[80] flex flex-col bg-abyss/90 backdrop-blur-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <div className="wrap flex h-20 shrink-0 items-center justify-between" onClick={(e) => e.stopPropagation()}>
        <p className="display text-2xl not-italic tabular-nums text-white/70">
          <span className="text-neon">{String(index + 1).padStart(2, '0')}</span> / {String(GALLERY.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer la galerie"
          className="glass inline-flex h-12 w-12 items-center justify-center rounded-full transition hover:rotate-90 hover:border-neon/50 hover:text-neon"
        >
          <X size={22} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-24">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={g.id}
            layoutId={dir === 0 ? `tile-${g.id}` : undefined}
            custom={dir}
            className="relative aspect-[3/4] max-h-full w-full max-w-5xl sm:aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-deep shadow-[0_40px_120px_-30px_rgba(0,229,255,.35)]"
            variants={{
              enter: (d) => (d ? { opacity: 0, x: reduce ? 0 : d * 140 } : {}),
              center: { opacity: 1, x: 0 },
              exit: (d) => ({ opacity: 0, x: reduce ? 0 : d * -140 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease }}
            drag={reduce ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1)
              else if (info.offset.x > 70) go(-1)
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Visual g={g} eager />
          </motion.div>
        </AnimatePresence>

        {[
          [-1, 'Image précédente', ChevronLeft, 'left-3 md:left-8'],
          [1, 'Image suivante', ChevronRight, 'right-3 md:right-8'],
        ].map(([d, label, Icon, pos]) => (
          <button
            key={d}
            type="button"
            aria-label={label}
            onClick={(e) => {
              e.stopPropagation()
              go(d)
            }}
            className={`glass absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full transition hover:scale-105 hover:border-neon/50 hover:text-neon active:scale-95 sm:inline-flex ${pos}`}
          >
            <Icon size={26} />
          </button>
        ))}
      </div>

      <div className="wrap flex shrink-0 justify-center gap-1 pb-8" onClick={(e) => e.stopPropagation()}>
        {GALLERY.map((x, i) => (
          <button
            key={x.id}
            type="button"
            aria-label={`Voir l’image ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => i !== index && onNav(i, i > index ? 1 : -1)}
            className="group flex h-11 items-center px-1.5"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-500 ${
                i === index ? 'w-10 bg-neon' : 'w-4 bg-white/25 group-hover:bg-white/50'
              }`}
            />
          </button>
        ))}
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const [dir, setDir] = useState(0)
  const lastFocus = useRef(null)

  const show = (i, el) => {
    lastFocus.current = el
    setDir(0)
    setOpen(i)
  }
  const nav = useCallback((i, d) => {
    setDir(d)
    setOpen(i)
  }, [])
  const close = useCallback(() => {
    setOpen(null)
    setTimeout(() => lastFocus.current?.focus({ preventScroll: true }), 60)
  }, [])

  return (
    <section id="galerie" aria-labelledby="galerie-title" className="relative py-20 md:py-28">
      <div className="wrap">
        <SectionHead id="galerie-title" index="04" eyebrow="Galerie" title="Dans l’eau," accent="au plus près.">
          Les tirs, les cages, les bonnets alignés au bord du bassin : la saison en images. Touchez une image pour
          l’agrandir.
        </SectionHead>

        <div className="mt-14 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <Reveal
              key={g.id}
              delay={(i % 4) * 0.06}
              className={`${g.span} ${i === 0 ? 'col-span-2 row-span-2' : ''} ${g.id === 'lignes' ? 'col-span-2' : ''}`}
            >
              <motion.button
                type="button"
                layoutId={`tile-${g.id}`}
                onClick={(e) => show(i, e.currentTarget)}
                aria-label={`Agrandir : ${g.alt}`}
                whileHover="hover"
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-3xl border border-white/10 bg-deep text-left"
              >
                <motion.div className="h-full w-full" variants={{ hover: { scale: 1.03 } }} transition={{ duration: 0.8, ease }}>
                  <Visual g={g} />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 transition group-hover:ring-neon/40" />
                <span className="glass pointer-events-none absolute bottom-4 right-4 inline-flex h-11 w-11 translate-y-2 items-center justify-center rounded-full opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <Expand size={18} />
                </span>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox index={open} dir={dir} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  )
}
