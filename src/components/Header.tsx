import { useEffect, useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { nav } from '@/data'
import { cn } from '@/lib/utils'

export function Header() {
  const [state, setState] = useState<'top' | 'shown' | 'hidden'>('top')

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80) setState('top')
      else if (Math.abs(y - last) > 4) setState(y < last ? 'shown' : 'hidden')
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'gutter fixed inset-x-0 top-0 z-40 flex items-center justify-between py-4 transition-[translate,background-color] duration-300 focus-within:translate-y-0',
        state === 'hidden' && '-translate-y-full',
        state === 'shown' && 'bg-white',
      )}
    >
      <a href="#top" className={cn('font-heading text-3xl leading-none transition-opacity', state === 'top' && 'portrait:invisible portrait:opacity-0')}>
        Marlowe Ian
      </a>
      <nav aria-label="Main" className="hidden gap-8 text-lg font-bold md:flex">
        {nav.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="underline-offset-8 hover:underline hover:decoration-signal hover:decoration-3">
            {item.label}
          </a>
        ))}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon-lg" className="-mr-2 size-11 md:hidden" aria-label="Open menu">
            <MenuIcon className="size-7" />
          </Button>
        </SheetTrigger>
        <SheetContent className="ocean w-full! max-w-none! border-0 text-white [&>[data-slot=sheet-close]]:size-11 [&>[data-slot=sheet-close]_svg]:size-7" onCloseAutoFocus={(event) => event.preventDefault()}>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Jump to a section</SheetDescription>
          <nav aria-label="Mobile" className="gutter mt-auto flex flex-col gap-2 pb-12">
            {nav.map((item) => (
              <SheetClose asChild key={item.id}>
                <a href={`#${item.id}`} className="font-heading text-6xl leading-none">
                  {item.label}
                </a>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
