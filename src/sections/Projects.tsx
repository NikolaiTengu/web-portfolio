import { useRef, useState } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { projects, type Project } from '@/data'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion'
import { cn } from '@/lib/utils'

const INTRO_COLOR = '#2f6bf0'

function ProjectCard({ project, active, onFocus }: { project: Project; active: boolean; onFocus: () => void }) {
  return (
    <article data-card className="shrink-0 md:w-[min(62vw,105svh)]">
      <Dialog>
        <DialogTrigger onFocus={onFocus} className="group block w-full text-left">
          <span className="relative block aspect-[16/10] overflow-hidden rounded-3xl bg-white">
            <img
              src={project.image}
              alt={`${project.name} website`}
              width={1600}
              height={850}
              loading="lazy"
              className={cn('size-full object-cover object-top transition-[filter,opacity] duration-500', !active && 'opacity-45 grayscale')}
            />
          </span>
          <span className="mt-4 flex items-center gap-3 font-heading text-3xl leading-none md:text-5xl">
            {project.name}
            <ArrowRightIcon className="size-8 transition-transform group-hover:translate-x-3 md:size-10" strokeWidth={1.75} />
          </span>
        </DialogTrigger>
        <DialogContent className="max-h-[92svh] gap-0 overflow-y-auto rounded-3xl p-0 text-base sm:max-w-5xl [&>[data-slot=dialog-close]]:size-11 [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-white">
          <img src={project.image} alt="" className="w-full" />
          <div className="grid gap-6 p-6 md:grid-cols-[1.4fr_1fr] md:p-10" style={{ background: project.color }}>
            <div>
              <DialogTitle className="text-4xl leading-none md:text-5xl">{project.name}</DialogTitle>
              <DialogDescription className="mt-4 text-lg leading-relaxed text-ink">{project.summary}</DialogDescription>
            </div>
            <div className="leading-relaxed">
              <p className="font-semibold">{project.credit}</p>
              <ul className="mt-3">
                {project.stack.map((tool) => (
                  <li key={tool} className="border-t border-ink/25 py-1.5">{tool}</li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  )
}

export function Projects() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState(-1)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-card]')
      const mm = gsap.matchMedia()

      // Wide screens: scrolling down slides the projects sideways
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.current!.scrollWidth - innerWidth
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onUpdate: () => {
              const middle = innerWidth * 0.62
              setActive(cards.findLastIndex((card) => card.getBoundingClientRect().left < middle))
            },
          },
        })
        pin.current = tween.scrollTrigger!
        return () => {
          pin.current = null
        }
      })

      // Small screens and reduced motion: a plain vertical list
      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        cards.forEach((card, i) =>
          ScrollTrigger.create({
            trigger: card,
            start: 'top 60%',
            end: 'bottom 40%',
            onToggle: (self) => self.isActive && setActive(i),
            onLeaveBack: () => setActive(i - 1),
          }),
        )
      })
    },
    { scope: root },
  )

  // Tabbing to a project brings it on screen
  const reveal = (index: number) => {
    const card = root.current!.querySelectorAll<HTMLElement>('[data-card]')[index]
    if (!pin.current || !card.querySelector(':focus-visible')) return
    const { start, end } = pin.current
    window.scrollTo({ top: Math.min(end, start + card.offsetLeft - innerWidth * 0.19), behavior: 'instant' })
  }

  return (
    <section
      ref={root}
      id="projects"
      className="overflow-clip transition-colors duration-700"
      style={{ backgroundColor: projects[active]?.color ?? INTRO_COLOR }}
    >
      <div
        ref={track}
        className="gutter relative flex flex-col gap-16 py-20 md:h-svh md:w-max md:flex-row md:items-center md:gap-[12vw] md:py-0 md:pr-[19vw] motion-reduce:md:h-auto motion-reduce:md:w-auto motion-reduce:md:flex-col motion-reduce:md:py-24"
      >
        <div className={cn('shrink-0 transition-colors duration-700 md:w-[62vw]', active < 0 ? 'text-white' : 'text-ink')}>
          <h2 className="display md:text-[clamp(6rem,14vw,14rem)]">Projects</h2>
          <p className="mt-10 max-w-md text-xl md:mt-16 leading-snug font-medium">
            A café, a rice kitchen and a diagnostic lab. One solo, two built with friends.
          </p>
        </div>
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} active={active === i} onFocus={() => reveal(i)} />
        ))}
      </div>
    </section>
  )
}
