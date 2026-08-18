import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="pipeline" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="PIPELINE"
          title="Experience, as a pipeline"
          subtitle="Each role as a processing stage: inputs applied, outputs produced. Figures are the ones reported for that role."
        />

        <div className="relative">
          <div className="absolute left-[15px] top-3 bottom-3 hidden w-px bg-line sm:block" />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <Reveal key={job.id} delay={i * 0.08}>
                <div className="relative sm:pl-11">
                  <span className="absolute left-0 top-1.5 hidden h-[31px] w-[31px] items-center justify-center border border-accent bg-base font-mono text-[10px] text-accent sm:flex">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="border border-line bg-panel">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-4">
                      <div>
                        <span className="sm:hidden font-mono text-[10px] text-accent">STAGE {String(i + 1).padStart(2, '0')} · </span>
                        <span className="font-serif text-lg font-semibold text-ink">{job.role}</span>
                        <span className="text-ink-faint"> / </span>
                        <span className="font-serif text-lg text-ink-soft">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-xs text-ink-faint">
                        <span>{job.location}</span>
                        <span className="tabular text-accent">{job.period}</span>
                      </div>
                    </div>

                    <ul className="divide-y divide-line">
                      {job.points.map((point, idx) => (
                        <li key={idx} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5">
                          <span className="font-mono text-[10px] text-ink-faint">{String(idx + 1).padStart(2, '0')}</span>
                          <p className="flex-1 min-w-[220px] text-sm leading-relaxed text-ink-soft">{point.text}</p>
                          {point.metric && (
                            <span className="whitespace-nowrap border border-signal/40 bg-signal-soft px-2 py-1 font-mono text-[11px] tabular text-signal">
                              {point.metric} {point.metricLabel}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
