import { useEffect } from 'react'

/*
 * Halo des cartes .spot : un seul écouteur, qui ne met à jour que la carte survolée
 * (une lecture de position, une écriture), une fois par image au plus.
 */
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let raf = 0
    let ev = null
    const run = () => {
      raf = 0
      const el = ev.target instanceof Element ? ev.target.closest('.spot') : null
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${ev.clientX - r.left}px`)
      el.style.setProperty('--my', `${ev.clientY - r.top}px`)
    }
    const onMove = (e) => {
      ev = e
      if (!raf) raf = requestAnimationFrame(run)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
