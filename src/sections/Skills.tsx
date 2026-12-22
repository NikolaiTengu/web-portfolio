import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { skills, stats } from '@/data'

export function Skills() {
  return (
    <section id="skills" className="gutter py-20 md:py-32">
      <h2 className="display">Skills</h2>

      <Tabs defaultValue={skills[0].name} orientation="vertical" className="mt-12 flex-col gap-8 md:flex-row md:items-stretch md:gap-14">
        <TabsList variant="line" className="w-full shrink-0 items-stretch justify-start gap-0! p-0 md:w-[38%]">
          {skills.map((skill) => (
            <TabsTrigger
              key={skill.name}
              value={skill.name}
              className="h-auto flex-none justify-between! rounded-none border-0 border-b border-ink/12 px-0 py-4 font-heading text-3xl text-ink/45 after:hidden hover:text-ink data-active:text-ocean md:py-6 md:text-5xl"
            >
              {skill.name}
              <span className="text-lg tracking-normal tabular-nums md:text-xl">{skill.level}%</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {skills.map((skill) => (
          <TabsContent
            key={skill.name}
            value={skill.name}
            className="flex min-h-88 animate-in flex-col justify-between gap-12 rounded-3xl bg-mist p-7 duration-300 fade-in-0 md:p-12"
          >
            <ul className="flex flex-wrap gap-x-[0.8em] font-heading text-3xl leading-[1.35] md:text-[clamp(2rem,3.600vw,3.500rem)]">
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div aria-hidden="true" className="h-3 rounded-full bg-white">
              <div className="h-full rounded-full bg-linear-to-r from-ocean to-surface" style={{ width: `${skill.level}%` }} />
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <dl className="mt-16 grid gap-x-12 gap-y-7 md:mt-24 md:grid-cols-2">
        {stats.map((stat) => (
          <div key={stat.name}>
            <div className="flex items-baseline justify-between text-xl font-medium">
              <dt>{stat.name}</dt>
              <dd className="tabular-nums">{stat.value}</dd>
            </div>
            <div aria-hidden="true" className="mt-3 h-1.5 rounded-full bg-mist">
              <div className="h-full rounded-full bg-ocean" style={{ width: `${stat.value}%` }} />
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
