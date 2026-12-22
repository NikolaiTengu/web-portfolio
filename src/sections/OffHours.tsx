import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { anime, games, music, type Cover } from '@/data'
import { cn } from '@/lib/utils'

function CoverWall({ covers }: { covers: Cover[] }) {
  const [current, setCurrent] = useState(covers[0])

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
      <div className="sticky top-0 z-10 flex items-center gap-5 self-start bg-abyss py-4 md:top-8 md:block md:py-0" aria-live="polite">
        <img key={current.image} src={current.image} alt="" className="aspect-square w-28 shrink-0 animate-in rounded-xl object-cover duration-300 fade-in-0 md:w-full md:rounded-3xl md:max-w-[52svh]" />
        <div className="md:mt-6 md:min-h-44">
          <p className="font-heading text-2xl leading-none text-balance md:text-4xl">{current.title}</p>
          <p className="mt-2 text-lg text-mist">{current.by}</p>
        </div>
      </div>
      <ul className="grid grid-cols-4 content-start gap-2.5 sm:grid-cols-5">
        {covers.map((cover) => (
          <li key={cover.title}>
            <button
              type="button"
              aria-label={`${cover.title}, ${cover.by}`}
              aria-pressed={cover === current}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setCurrent(cover)}
              onFocus={() => setCurrent(cover)}
              onClick={() => setCurrent(cover)}
              className={cn('relative block w-full rounded-lg transition-transform duration-200', cover === current && 'z-1 outline-3 outline-offset-2 outline-surface')}
            >
              <img src={cover.image} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const tab =
  'h-auto flex-none px-0 py-2 text-xl font-medium text-mist/70 after:h-0.5! after:bg-surface! hover:text-white data-active:text-white md:text-2xl'

export function OffHours() {
  return (
    <section id="off-hours" className="panel gutter bg-abyss py-20 text-white md:py-32">
      <h2 className="display">Off hours</h2>
      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-mist">
        Gaming, reading and deep thinking. This is what I play, watch and listen to.
      </p>
      <Tabs defaultValue="music" className="mt-12 gap-10">
        <TabsList variant="line" className="h-auto! gap-8">
          <TabsTrigger value="music" className={tab}>Music</TabsTrigger>
          <TabsTrigger value="anime" className={tab}>Anime</TabsTrigger>
          <TabsTrigger value="games" className={tab}>Games</TabsTrigger>
        </TabsList>
        <TabsContent value="music"><CoverWall covers={music} /></TabsContent>
        <TabsContent value="anime"><CoverWall covers={anime} /></TabsContent>
        <TabsContent value="games">
          <ul className="font-heading text-[clamp(2rem,5.500vw,5rem)] leading-[1.1]">
            {games.map((game) => (
              <li key={game} className="w-fit transition-[color,translate] duration-200 hover:translate-x-4 hover:text-surface">{game}</li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </section>
  )
}
