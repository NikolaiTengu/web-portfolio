import { useEffect, useState } from 'react'
import { ArrowUpRightIcon } from 'lucide-react'
import { Water } from '@/components/Water'
import { openHours, person } from '@/data'
import { availability, clock, manilaMinutes } from '@/lib/hours'

const percent = (hours: number) => `${(hours / 24) * 100}%`

function Availability() {
  const [minutes, setMinutes] = useState(() => manilaMinutes(new Date()))

  useEffect(() => {
    const timer = setInterval(() => setMinutes(manilaMinutes(new Date())), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="text-xl font-medium">{availability(minutes).label}</span>
        <span className="text-xl font-medium tabular-nums">{clock(minutes)} in the Philippines</span>
      </p>
      <div aria-hidden="true" className="relative mt-5 h-3 rounded-full bg-abyss/50">
        {openHours.map(({ from, to }) => (
          <span key={from} className="absolute inset-y-0 rounded-full bg-surface" style={{ left: percent(from), width: percent(to - from) }} />
        ))}
        <span className="absolute top-1/2 size-6 -translate-1/2 rounded-full border-4 border-ocean bg-white" style={{ left: percent(minutes / 60) }} />
      </div>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">
        I reply from 10:00 to 12:00 and 18:00 to 19:00 (GMT+8). Messages outside those hours may wait until the next day.
      </p>
    </div>
  )
}

export function Contact() {
  return (
    <section id="contact" className="panel relative isolate text-white">
      <Water className="-z-10" />
      <div className="gutter pt-[34svh] pb-8">
        <h2 className="display">Say hello</h2>
        <a
          href={`mailto:${person.email}`}
          className="mt-8 inline-block font-heading text-[clamp(1.250rem,4.200vw,4rem)] leading-none underline decoration-2 underline-offset-[0.18em] hover:decoration-surface"
        >
          {person.email}
        </a>
        <div className="mt-6 flex gap-8 text-xl font-medium">
          {[['GitHub', person.github], ['LinkedIn', person.linkedin]].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-1 py-2 underline-offset-8 hover:underline">
              {label}
              <ArrowUpRightIcon className="size-5" />
            </a>
          ))}
        </div>
        <div className="mt-20">
          <Availability />
        </div>
        <footer className="mt-20 flex flex-wrap justify-between gap-4 font-medium">
          <p>© 2026 {person.name}</p>
          <a href="#top" className="underline-offset-8 hover:underline">Back to the surface</a>
        </footer>
      </div>
    </section>
  )
}
