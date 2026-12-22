import { useRef } from 'react'
import { Water } from '@/components/Water'
import { Button } from '@/components/ui/button'
import { gsap, reducedMotion, useGSAP } from '@/lib/motion'

export function Hero() {
  const root = useRef<HTMLElement>(null)

  // She bobs gently, as if floating
  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.fromTo('[data-float]', { y: -10, rotation: -1.5 }, { y: 12, rotation: 2, duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="p-3">
      <div className="panel relative isolate m-0 flex h-[calc(100svh-1.5rem)] flex-col justify-end text-white portrait:min-h-140 landscape:min-h-80">
        <Water className="-z-10" />
        <div className="pointer-events-none absolute top-[10svh] left-[64%] -z-10 h-[66svh] -translate-x-1/2 md:portrait:h-[54svh] landscape:left-[62%] landscape:h-[85svh] landscape:[@media(max-height:500px)]:h-[74svh]">
          <img
            data-float
            src="/dober.webp"
            alt="Mejiro Dober from Umamusume: Pretty Derby, floating in the water"
            width={280}
            height={893}
            className="h-full w-auto max-w-none mask-b-from-60% mask-b-to-95% mask-no-repeat"
          />
        </div>
        <div className="px-[clamp(1rem,4.2vw,4.25rem)] pb-6 md:pb-12 landscape:[@media(max-height:500px)]:pb-5">
          <h1 className="text-[clamp(3.25rem,18.500vw,9rem)] leading-[0.9] tracking-[-0.055em]! landscape:text-[8.800vw] landscape:whitespace-nowrap">
            Marlowe <br className="landscape:hidden" />
            Ian <br className="landscape:hidden" />
            Jumagbas
          </h1>
          <div className="mt-6 flex flex-col justify-between gap-6 md:mt-10 md:flex-row md:items-end landscape:[@media(max-height:500px)]:mt-4">
            <p className="max-w-[26ch] text-xl leading-snug font-medium text-pretty md:text-2xl">
              Full-stack developer and 2026 BSIT graduate, open to opportunities.
            </p>
            <div className="flex shrink-0 gap-3">
              <Button asChild className="h-12 rounded-full bg-white px-6 text-base text-ink hover:bg-surface">
                <a href="#contact">Get in touch</a>
              </Button>
              <Button asChild variant="ghost" className="h-12 rounded-full bg-white/15 px-6 text-base hover:bg-white/30 hover:text-white">
                <a href="#projects">See projects</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
