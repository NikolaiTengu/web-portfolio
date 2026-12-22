import { useRef, useState } from 'react'
import { gsap, reducedMotion, useGSAP } from '@/lib/motion'

const KEY = 'intro-seen'

const shouldPlay = () => {
  try {
    return !reducedMotion() && !sessionStorage.getItem(KEY)
  } catch {
    return false
  }
}

/** The clock runs up to midnight while the water rises. Plays once per visit; click to skip. */
export function Loader() {
  const [playing, setPlaying] = useState(shouldPlay)
  const root = useRef<HTMLDivElement>(null)
  const clock = useRef<HTMLSpanElement>(null)

  const finish = () => {
    sessionStorage.setItem(KEY, '1')
    setPlaying(false)
  }

  useGSAP(
    () => {
      if (!playing) return
      const time = { minutes: 23 * 60 + 12 }
      gsap
        .timeline({ onComplete: finish })
        .to(time, {
          minutes: 24 * 60,
          duration: 1.5,
          ease: 'power2.inOut',
          onUpdate: () => {
            const total = Math.floor(time.minutes) % 1440
            clock.current!.textContent = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
          },
        })
        .fromTo('[data-wave]', { yPercent: 100 }, { yPercent: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.12 }, 0)
        .to('[data-wave-path]', { xPercent: -50, duration: 2.4, ease: 'none' }, 0)
        .to(root.current, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, 1.85)
    },
    { scope: root, dependencies: [playing] },
  )

  if (!playing) return null

  return (
    <div ref={root} onClick={finish} aria-hidden="true" className="fixed inset-0 z-100 overflow-hidden bg-white">
      {['#19c4fa', '#0a3fd6'].map((color, i) => (
        <div key={color} data-wave className="absolute inset-0" style={{ top: `${-4 + i * 6}%` }}>
          <svg data-wave-path viewBox="0 0 200 10" preserveAspectRatio="none" className="h-[8vh] w-[200%]" style={{ fill: color }}>
            <path d="M0 5C12.500 0 37.500 0 50 5S87.500 10 100 5 137.500 0 150 5 187.500 10 200 5V11H0Z" />
          </svg>
          <div className="-mt-px h-full" style={{ background: color }} />
        </div>
      ))}
      <span ref={clock} className="display absolute inset-0 grid place-items-center text-white mix-blend-difference tabular-nums">
        23:12
      </span>
    </div>
  )
}
