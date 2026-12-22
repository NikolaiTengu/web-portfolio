import { openHours } from '@/data'

const DAY = 24 * 60
const pad = (n: number) => String(n).padStart(2, '0')

/** Minutes since midnight in the Philippines (UTC+8, no daylight saving) */
export const manilaMinutes = (now: Date) => (now.getUTCHours() * 60 + now.getUTCMinutes() + 8 * 60) % DAY

export const clock = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`

export function availability(minutes: number) {
  const open = openHours.find(({ from, to }) => minutes >= from * 60 && minutes < to * 60)
  if (open) return { open: true, label: `Open for messages until ${clock(open.to * 60)}` }

  const next = openHours.find(({ from }) => from * 60 > minutes)
  const wait = next ? next.from * 60 - minutes : openHours[0].from * 60 + DAY - minutes
  const hours = Math.floor(wait / 60)
  const mins = wait % 60
  const duration = [hours && `${hours} h`, mins && `${mins} min`].filter(Boolean).join(' ')
  return { open: false, label: `Away for now, back in ${duration}` }
}
