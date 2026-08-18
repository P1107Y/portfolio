import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-28">
      <SectionHeading kicker="Experience" title="Where I've worked" />

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line sm:left-[7px]" />

        <div className="space-y-14">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <div className="relative pl-8">
                <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-base" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {job.role} · {job.company}
                  </h3>
                  <span className="text-sm font-medium text-accent">{job.period}</span>
                </div>
                <p className="mt-0.5 text-sm text-ink-soft">{job.location}</p>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
