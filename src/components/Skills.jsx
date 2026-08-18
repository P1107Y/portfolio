import { useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups, skillUsage, sourceLabels } from '../data/content'

export default function Skills() {
  const [active, setActive] = useState(null)

  const refs = active && skillUsage[active] ? skillUsage[active].map((id) => sourceLabels[id]) : null

  return (
    <section id="matrix" className="border-t border-line bg-base-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="MATRIX"
          title="Technology matrix"
          subtitle="Grouped by category. Skills with a highlighted border are cited in a specific role or case study below; click one to see where."
        />

        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Reveal key={group.title} className="bg-panel p-5">
              <div className="mb-4 font-mono text-[11px] tracking-[0.15em] text-ink-faint">
                {group.title.toUpperCase()}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => {
                  const hasRefs = Boolean(skillUsage[skill])
                  const isActive = active === skill
                  return (
                    <button
                      key={skill}
                      onClick={() => hasRefs && setActive(isActive ? null : skill)}
                      className={`border px-2 py-1 font-mono text-[11px] transition-colors ${
                        isActive
                          ? 'border-accent bg-accent text-[var(--color-base)]'
                          : hasRefs
                            ? 'border-accent/50 text-ink-soft hover:border-accent hover:text-accent cursor-pointer'
                            : 'border-line text-ink-soft cursor-default'
                      }`}
                    >
                      {skill}
                    </button>
                  )
                })}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 flex min-h-[20px] items-center gap-2 font-mono text-xs">
          {active && refs ? (
            <>
              <span className="text-accent">{active}</span>
              <span className="text-ink-faint">cited in</span>
              <span className="text-ink-soft">{refs.join(' · ')}</span>
            </>
          ) : (
            <span className="text-ink-faint">Select a bordered skill above to see its citation.</span>
          )}
        </div>
      </div>
    </section>
  )
}
