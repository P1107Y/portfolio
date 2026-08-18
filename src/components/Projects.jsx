import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="cases" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          label="CASE STUDIES"
          title="Applied work"
          subtitle="Five projects. Metrics shown are only the ones stated for that project."
        />

        <div className="divide-y divide-line border border-line">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <div className="grid gap-4 bg-panel px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-6">
                <div className="flex items-baseline gap-3 sm:contents">
                  <span className="font-mono text-sm text-accent">{project.index}</span>
                  <span className="font-serif text-base font-semibold text-ink sm:text-lg">{project.title}</span>
                </div>

                <div className="sm:col-start-2">
                  <p className="text-sm leading-relaxed text-ink-soft">{project.approach}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="border border-line px-2 py-1 font-mono text-[11px] text-ink-soft">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.metric && (
                  <span className="h-fit whitespace-nowrap border border-accent/40 bg-accent-soft px-2 py-1 font-mono text-[11px] tabular text-accent sm:col-start-3">
                    {project.metric.value} {project.metric.label}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
