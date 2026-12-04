import { useEffect } from 'react'

/**
 * Continuous, scroll-driven zoom.
 *
 * Each matched element eases from a slightly smaller size up to its natural
 * size as it enters the viewport, holds at 1 while it is on screen, then eases
 * back down as it leaves. The scale is a pure function of the element's
 * position, so it follows the visitor's scroll speed and reverses naturally
 * when they scroll back up, instead of firing once like an entrance animation.
 *
 * Reads happen before writes, transforms are applied directly to the DOM (no
 * React state, so no re-renders while scrolling), and the whole effect is
 * skipped when the visitor prefers reduced motion.
 */

type ZoomTarget = {
  el: HTMLElement
  /** Scale at the moment the element enters or leaves (0.94 = 6% smaller). */
  depth: number
  /** Opacity at that same moment. */
  fade: number
}

const TARGETS = [
  // Whole sections: a noticeable but readable zoom.
  { selector: 'main > section', depth: 0.94, fade: 0.9 },
  // Project cards inside the already-scaled section: much subtler.
  { selector: '#projects article', depth: 0.975, fade: 0.96 },
] as const

/** Fraction of the viewport height a section travels while zooming in. */
const ENTER_DISTANCE = 0.7
/** Fraction of the viewport height a section travels while zooming out. */
const EXIT_DISTANCE = 0.45

export function useScrollZoom() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Modern browsers animate this on the compositor; only fall back to JS where
    // scroll-driven timelines are not supported.
    if (CSS.supports('animation-timeline: view()')) return

    let targets: ZoomTarget[] = []
    let frame = 0
    const lastWritten = new WeakMap<HTMLElement, { scale: number; opacity: number }>()

    const collect = () => {
      targets = []
      for (const { selector, depth, fade } of TARGETS) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          el.dataset.zoom = 'on'
          targets.push({ el, depth, fade })
        })
      }
    }

    const apply = () => {
      frame = 0
      const vh = window.innerHeight
      const pending: Array<{ el: HTMLElement; scale: number; opacity: number }> = []

      // read
      for (const { el, depth, fade } of targets) {
        const rect = el.getBoundingClientRect()

        // 0 while the element is still below the fold, 1 once it has settled in
        const enter = Math.min(1, Math.max(0, (vh - rect.top) / (vh * ENTER_DISTANCE)))
        // 1 while it is on screen, 0 once it has scrolled away above
        const exit = Math.min(1, Math.max(0, rect.bottom / (vh * EXIT_DISTANCE)))
        const presence = Math.min(enter, exit)
        const eased = presence * presence * (3 - 2 * presence) // smoothstep

        pending.push({
          el,
          scale: depth + (1 - depth) * eased,
          opacity: fade + (1 - fade) * eased,
        })
      }

      // write only what changed, and leave settled elements with no transform at
      // all so they cost nothing to composite while they sit on screen
      for (const { el, scale, opacity } of pending) {
        const previous = lastWritten.get(el)

        if (scale === 1 && opacity === 1) {
          if (previous && previous.scale !== 1) {
            el.style.transform = ''
            el.style.opacity = ''
            el.style.willChange = ''
            lastWritten.set(el, { scale: 1, opacity: 1 })
          }
          continue
        }

        const rounded = { scale: Math.round(scale * 1000) / 1000, opacity: Math.round(opacity * 100) / 100 }
        if (previous && previous.scale === rounded.scale && previous.opacity === rounded.opacity) continue

        el.style.willChange = 'transform, opacity'
        el.style.transform = `scale3d(${rounded.scale}, ${rounded.scale}, 1)`
        el.style.opacity = `${rounded.opacity}`
        lastWritten.set(el, rounded)
      }
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply)
    }

    collect()
    apply()

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    // fonts and lazy images can change section heights after first paint
    const settle = window.setTimeout(() => {
      collect()
      schedule()
    }, 700)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.clearTimeout(settle)
      if (frame) window.cancelAnimationFrame(frame)
      for (const { el } of targets) {
        el.style.transform = ''
        el.style.opacity = ''
        delete el.dataset.zoom
      }
    }
  }, [])
}
