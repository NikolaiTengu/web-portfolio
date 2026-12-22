import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { skills, stats } from '@/data'

export function Skills() {
  return (
    <section id="skills" className="overflow-clip bg-white py-20 md:py-32">
      <h2 className="gutter font-heading text-5xl leading-none md:text-7xl">Skills</h2>

      <Tabs defaultValue={skills[0].name} orientation="vertical" className="mt-10 flex-col gap-0 md:flex-row md:items-stretch">
        <TabsList variant="line" className="gutter w-full shrink-0 items-start justify-center gap-0! md:w-1/2 md:pr-0">
          {skills.map((skill) => (
            <TabsTrigger
              key={skill.name}
              value={skill.name}
              className="group/skill relative isolate h-auto w-fit! flex-none px-0 py-0 text-[clamp(3.5rem,9.500vw,9rem)] leading-[0.9] font-black tracking-[-0.05em] text-mist transition-[color,translate] duration-300 after:hidden hover:text-surface data-active:translate-x-6 data-active:text-ocean md:data-active:translate-x-12"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-[22%] -left-6 w-0 bg-signal transition-[width] duration-300 [clip-path:polygon(0_0,100%_50%,0_100%)] group-data-[state=active]/skill:w-5 md:-left-12 md:group-data-[state=active]/skill:w-10"
              />
              {skill.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {skills.map((skill) => (
          <TabsContent
            key={skill.name}
            value={skill.name}
            className="ocean mt-10 min-h-120 animate-in px-8 py-12 text-white duration-400 fade-in-0 slide-in-from-right-16 md:mt-0 md:py-16 md:pr-[5vw] md:pl-[11vw] md:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]"
          >
            <p className="flex items-baseline gap-3 md:justify-end">
              <span className="font-heading text-8xl leading-none md:text-9xl">{skill.level}</span>
              <span className="text-lg font-semibold">out of 100</span>
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-3xl leading-tight font-bold md:text-4xl">
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>

      <dl className="gutter mt-20 grid gap-x-12 gap-y-6 md:grid-cols-2">
        {stats.map((stat) => (
          <div key={stat.name}>
            <div className="flex items-baseline justify-between">
              <dt className="text-xl font-bold">{stat.name}</dt>
              <dd className="font-heading text-4xl leading-none">{stat.value}</dd>
            </div>
            <div aria-hidden="true" className="mt-2 h-3 -skew-x-[30deg] bg-mist">
              <div className="h-full bg-ocean" style={{ width: `${stat.value}%` }} />
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}
