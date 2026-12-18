import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data'
import { RippleButton, Wordmark } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('accueil')

  useEffect(() => {
    // Repère invisible de 24 px en haut de page : l'en-tête change quand il sort de l'écran.
    // Aucun calcul pendant le défilement (un écouteur « scroll » relisait la position à chaque événement).
    const mark = document.createElement('div')
    mark.setAttribute('aria-hidden', 'true')
    mark.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none;visibility:hidden'
    document.body.prepend(mark)
    const top = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    top.observe(mark)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) io.observe(el)
    })
    return () => {
      top.disconnect()
      mark.remove()
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onHash = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHash)
    }
  }, [open])

  return (
    <>
      <a
        href="#contenu"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-neon px-5 py-3 text-sm font-semibold text-abyss focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
        <div
          className={`wrap flex h-16 items-center justify-between gap-4 rounded-2xl border pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-500 md:h-[4.25rem] md:pl-5 ${
            scrolled || open ? 'frost border-white/10 shadow-[0_20px_50px_-25px_rgba(0,0,0,.7)]' : 'border-transparent'
          }`}
        >
          <a href="#accueil" aria-label="SN Harnes Water-Polo, retour à l'accueil" className="rounded-lg">
            <Wordmark />
          </a>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? 'true' : undefined}
                    className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                      active === n.id ? 'text-white' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {active === n.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <RippleButton href="#rejoindre">Infos pratiques</RippleButton>
            </span>
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col bg-abyss/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="caustics slow opacity-60" />
            <nav aria-label="Navigation mobile" className="relative">
              <ul className="space-y-1">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className="display block py-2 text-5xl text-white transition-colors hover:text-neon"
                    >
                      {n.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <RippleButton href="#rejoindre" onClick={() => setOpen(false)} className="relative mt-auto w-full">
              Infos pratiques
            </RippleButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
