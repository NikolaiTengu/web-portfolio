import { Water } from '@/components/Water'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="top" className="relative isolate h-svh overflow-hidden portrait:min-h-160 landscape:min-h-80">
      <Water split />

      <div className="gutter absolute inset-x-0 bottom-0 pb-8 md:pb-14 landscape:[@media(max-height:500px)]:pb-5">
        <h1 className="font-heading text-[clamp(3.5rem,min(17vw,11svh),6rem)] leading-[0.84] tracking-tight landscape:text-[clamp(3.25rem,min(11.500vw,19svh),14rem)]">
          Marlowe
          <br />
          Ian
          <br />
          Jumagbas
        </h1>
        <p className="mt-6 max-w-xs text-lg leading-snug font-semibold text-pretty landscape:[@media(max-height:500px)]:mt-3 landscape:[@media(max-height:500px)]:text-base">
          Full-stack developer and BSIT graduate, open to opportunities.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 landscape:[@media(max-height:500px)]:mt-3">
          <Button asChild className="h-12 rounded-full bg-signal px-6 text-base font-bold text-abyss hover:bg-abyss hover:text-white">
            <a href="#contact">Get in touch</a>
          </Button>
          <Button asChild variant="ghost" className="h-12 rounded-full border-2 border-current px-6 text-base font-bold hover:bg-ocean hover:text-white">
            <a href="#projects">See projects</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
