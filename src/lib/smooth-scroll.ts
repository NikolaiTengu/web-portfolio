import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { gsap, reducedMotion, ScrollTrigger } from '@/lib/motion'

/** Eases wheel scrolling and in-page links. Does nothing for visitors who prefer reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return

    const lenis = new Lenis({
      lerp: 0.09,
      // Leave the wheel alone while a dialog or the mobile menu is open
      prevent: () => document.body.hasAttribute('data-scroll-locked'),
    })
    lenis.on('scroll', ScrollTrigger.update)

    // One shared clock, so pinned sections never lag behind the page
    const tick = (seconds: number) => lenis.raf(seconds * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const hash = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')?.hash
      const section = hash && document.getElementById(hash.slice(1))
      if (!section) return

      event.preventDefault()
      history.pushState(null, '', hash)
      section.tabIndex = -1
      section.focus({ preventScroll: true })
      // A pinned section moves with the page; its spacer marks where it really starts
      lenis.scrollTo(section.closest<HTMLElement>('.pin-spacer') ?? section, { duration: 1.4, force: true })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [])
}
