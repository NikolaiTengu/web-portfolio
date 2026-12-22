import { useRef } from 'react'
import { Water } from '@/components/Water'
import { Button } from '@/components/ui/button'
import { gsap, reducedMotion, useGSAP } from '@/lib/motion'

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      // Drift, as if hanging in the water
      gsap.fromTo('[data-drift]', { rotation: -1.4, y: -8 }, { rotation: 1.4, y: 10, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('[data-figure]', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      const x = gsap.quickTo('[data-figure]', 'x', { duration: 1.2, ease: 'power3' })
      const move = (event: PointerEvent) => x((event.clientX / innerWidth - 0.5) * -30)
      window.addEventListener('pointermove', move, { passive: true })
      return () => window.removeEventListener('pointermove', move)
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="relative isolate h-svh overflow-hidden portrait:min-h-160 landscape:min-h-80">
      <Water split />

      <div
        data-figure
        className="pointer-events-none absolute -top-[5svh] left-1/2 aspect-square w-[min(118vw,62svh)] -translate-x-1/2 landscape:left-[57%] landscape:w-[min(98svh,66vw)]"
      >
        <div data-drift className="origin-top">
          <img src="/marlowe-ink.webp" alt="Marlowe, upside down and drawn in blue ink, sinking into water" width={1500} height={1500} className="size-full rotate-180" />
        </div>
      </div>

      <div className="gutter absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-8 md:pb-14 landscape:flex-row landscape:items-end landscape:justify-between">
        <h1 className="font-heading text-[clamp(3.5rem,min(17vw,11svh),6rem)] leading-[0.84] tracking-tight landscape:text-[clamp(3.5rem,min(9.200vw,19svh),10rem)]">
          Marlowe
          <br />
          Ian
          <br />
          Jumagbas
        </h1>
        <div className="max-w-xs landscape:text-white landscape:[@media(max-height:500px)]:max-w-[21vw]">
          <p className="text-lg leading-snug landscape:[@media(max-height:500px)]:text-base font-semibold text-pretty">
            Full-stack developer and BSIT graduate, open to opportunities.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-full bg-signal px-6 text-base font-bold text-abyss hover:bg-abyss hover:text-white">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button asChild variant="ghost" className="landscape:[@media(max-height:500px)]:hidden h-12 rounded-full border-2 border-current px-6 text-base font-bold hover:bg-white hover:text-ocean">
              <a href="#projects">See projects</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
