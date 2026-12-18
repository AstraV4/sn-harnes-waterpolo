import { useEffect, useState } from 'react'

/*
 * Préférence d'animation du site.
 * Les animations sont actives par défaut, même quand le système demande à les réduire
 * (sur beaucoup d'ordinateurs ce réglage est coupé sans que l'utilisateur le sache).
 * Dans ce cas, seuls les effets liés au défilement (parallaxe, accélération du bandeau)
 * sont coupés. Le bouton « Animations » du pied de page permet de tout réduire.
 */
const KEY = 'sn-motion'
const EVENT = 'sn-motion-change'

export const isCalm = () => {
  try {
    return localStorage.getItem(KEY) === 'calm'
  } catch {
    return false
  }
}

export const osReduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

export function applyCalmClass() {
  document.documentElement.classList.toggle('calm', isCalm())
}

export function setCalm(value) {
  try {
    localStorage.setItem(KEY, value ? 'calm' : 'full')
  } catch {
    /* stockage indisponible : la préférence vaut pour la visite */
  }
  document.documentElement.classList.toggle('calm', value)
  window.dispatchEvent(new Event(EVENT))
}

/* true quand le visiteur a choisi « animations réduites » sur le site */
export function useCalm() {
  const [calm, set] = useState(isCalm)
  useEffect(() => {
    const f = () => set(isCalm())
    window.addEventListener(EVENT, f)
    return () => window.removeEventListener(EVENT, f)
  }, [])
  return calm
}

/* true quand il faut couper les effets liés au défilement */
export function useNoScrollFx() {
  const calm = useCalm()
  // écrans tactiles : pas d'effet calculé en JavaScript pendant le défilement
  return calm || osReduced() || (window.matchMedia?.('(pointer: coarse)').matches ?? false)
}

/*
 * Mode allégé automatique : sans accélération graphique (rendu logiciel), chaque animation
 * décorative oblige le processeur à recomposer tout l'écran. On les fige dans ce cas.
 */
export function detectLite() {
  try {
    const gl = document.createElement('canvas').getContext('webgl')
    let soft = !gl
    if (gl) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info')
      const r = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ''
      soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(r)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
    document.documentElement.classList.toggle('lite', soft)
  } catch {
    /* détection impossible : on garde les animations */
  }
}
