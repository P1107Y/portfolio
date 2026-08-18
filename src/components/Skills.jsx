import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="bg-base-soft py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          kicker="Skills"
          title="Tools & technologies I work with"
          subtitle="A snapshot of the languages, frameworks, and platforms behind my projects."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 2) * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40">
                <h3 className="mb-4 font-display text-sm font-semibold text-ink">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong transition-transform hover:-translate-y-0.5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
