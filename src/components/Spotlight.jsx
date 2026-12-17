import { useEffect } from 'react'

/* Un seul écouteur pour toutes les cartes .spot : position du curseur en variables CSS */
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let raf = 0
    let ev = null
    const run = () => {
      raf = 0
      const { clientX: x, clientY: y } = ev
      for (const el of document.querySelectorAll('.spot')) {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > innerHeight + 200) continue
        el.style.setProperty('--mx', `${x - r.left}px`)
        el.style.setProperty('--my', `${y - r.top}px`)
      }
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
