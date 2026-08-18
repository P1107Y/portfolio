import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="bg-base-soft py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          kicker="Projects"
          title="Selected work"
          subtitle="A mix of Generative AI applications, deep learning research, and applied data engineering."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08} className="h-full">
              <article className="group h-full rounded-2xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
                <h3 className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
