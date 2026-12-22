const facts = [
  ['Goes by', 'Ian, or Xenon'],
  ['Studied', "BS Information Technology, Saint Mary's University, Bayombong"],
  ['Looking for', 'Opportunities to contribute, grow and build in tech'],
]

const focus = ['full-stack development', 'React.js', 'Node.js', 'database design', 'UI/UX design', 'DevOps']

export function About() {
  return (
    <section id="about" className="overflow-clip bg-mist">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="gutter py-20 md:py-32">
          <h2 className="display">About</h2>
          <div className="mt-10 max-w-[58ch] space-y-5 text-lg leading-relaxed">
            <p>
              I graduated with a Bachelor of Science in Information Technology from Saint Mary&apos;s University,
              Bayombong. Now I&apos;m building real-world experience and getting ready for work in the IT industry.
            </p>
            <p>
              I&apos;m sharpening my skills in full-stack development and software engineering with React, Next.js and
              Node.js, and learning how the wider IT landscape fits together: systems, workflows and practical problem
              solving.
            </p>
          </div>
          <dl className="mt-10 max-w-[58ch] border-t border-ink/25">
            {facts.map(([term, detail]) => (
              <div key={term} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/25 py-3">
                <dt className="font-bold">{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ocean relative min-h-[85vw] md:min-h-0">
          <img
            src="/marlowe.webp"
            alt="Marlowe Ian Jumagbas in glasses and a white collared shirt"
            width={1080}
            height={1080}
            loading="lazy"
            className="absolute inset-x-0 bottom-0 mx-auto aspect-square w-full max-w-[85svh] object-cover"
          />
        </div>
      </div>

      <div className="gutter grid gap-10 bg-white py-20 md:grid-cols-[1fr_1.1fr] md:py-28">
        <h2 className="font-heading text-5xl leading-none md:text-7xl">On-the-job training</h2>
        <div className="max-w-[58ch] text-lg leading-relaxed">
          <h3 className="font-sans text-2xl font-bold">DICT Nueva Vizcaya Provincial Office</h3>
          <p>ICT intern, completed</p>
          <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-signal">
            <li>Assisted with day-to-day ICT support, documentation and office technology.</li>
            <li>Applied what I studied to real public-service technology workflows.</li>
            <li>Grew my communication, problem solving and technical operations skills.</li>
          </ul>
        </div>
        <p className="font-heading text-[clamp(2rem,4.600vw,4.250rem)] leading-[1.05] text-balance text-ocean md:col-span-2 md:mt-12">
          Right now I&apos;m focused on {focus.slice(0, -1).join(', ')} and {focus.at(-1)}.
        </p>
      </div>
    </section>
  )
}
