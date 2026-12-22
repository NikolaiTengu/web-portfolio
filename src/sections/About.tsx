const facts = [
  ['Goes by', 'Ian, or Xenon'],
  ['Studied', "BS Information Technology, Saint Mary's University, Bayombong"],
  ['Graduated', '2026'],
  ['Looking for', 'Opportunities to contribute, grow and build in tech'],
]

const focus = ['full-stack development', 'React.js', 'Node.js', 'database design', 'UI/UX design', 'DevOps']

export function About() {
  return (
    <section id="about" className="overflow-clip">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className="gutter py-20 md:py-32">
          <h2 className="display">About</h2>
          <div className="mt-10 max-w-[58ch] space-y-5 text-lg leading-relaxed">
            <p>
              I graduated in 2026 with a Bachelor of Science in Information Technology from Saint Mary&apos;s University,
              Bayombong. Now I&apos;m building real-world experience and getting ready for work in the IT industry.
            </p>
            <p>
              I&apos;m sharpening my skills in full-stack development and software engineering with React, Next.js and
              Node.js, and learning how the wider IT landscape fits together: systems, workflows and practical problem
              solving.
            </p>
          </div>
          <dl className="mt-10 max-w-[58ch] border-t border-ink/12">
            {facts.map(([term, detail]) => (
              <div key={term} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/12 py-3">
                <dt className="font-medium text-ocean">{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="panel self-center">
          <img
            src="/marlowe.webp"
            alt="Graduation portrait of Marlowe Ian Jumagbas in glasses and an embroidered cream barong"
            width={1280}
            height={1600}
            loading="lazy"
            className="aspect-square w-full object-cover object-top"
          />
        </div>
      </div>

      <div className="gutter grid gap-10 py-20 md:grid-cols-[1fr_1.1fr] md:py-28">
        <h2 className="font-heading text-4xl leading-none md:text-6xl">On-the-job training</h2>
        <div className="max-w-[58ch] text-lg leading-relaxed">
          <h3 className="text-2xl font-semibold tracking-tight">DICT Nueva Vizcaya Provincial Office</h3>
          <p>ICT intern, completed</p>
          <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-ocean">
            <li>Assisted with day-to-day ICT support, documentation and office technology.</li>
            <li>Applied what I studied to real public-service technology workflows.</li>
            <li>Grew my communication, problem solving and technical operations skills.</li>
          </ul>
        </div>
        <p className="font-heading text-[clamp(1.750rem,4vw,3.750rem)] leading-[1.1] text-balance text-ocean md:col-span-2 md:mt-12">
          Right now I&apos;m focused on {focus.slice(0, -1).join(', ')} and {focus.at(-1)}.
        </p>
      </div>
    </section>
  )
}
