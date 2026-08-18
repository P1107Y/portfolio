import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { timeline } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function toDate(str) {
  return new Date(str)
}

export default function Trajectory() {
  const [active, setActive] = useState(null)

  const { lanes, ticks, rangeStart } = useMemo(() => {
    const now = new Date()
    const starts = timeline.map((t) => toDate(t.start))
    const ends = timeline.map((t) => (t.end ? toDate(t.end) : now))
    const rangeStart = new Date(Math.min(...starts))
    const rangeEnd = new Date(Math.max(...ends, now))
    const totalMs = rangeEnd - rangeStart
    const TRACK_WIDTH = 90 // leave the remaining % as label margin so nothing clips at the edge

    const fraction = (d) => ((d - rangeStart) / totalMs) * TRACK_WIDTH

    const withPos = timeline.map((t) => {
      const s = toDate(t.start)
      const e = t.end ? toDate(t.end) : now
      return {
        ...t,
        left: fraction(s),
        width: Math.max(fraction(e) - fraction(s), 1.5),
        isOngoing: !t.end,
      }
    })

    const lanes = [
      { key: 'work', label: 'EMPLOYMENT', items: withPos.filter((t) => t.kind === 'work') },
      { key: 'education', label: 'EDUCATION', items: withPos.filter((t) => t.kind === 'education') },
    ]

    const startYear = rangeStart.getFullYear()
    const endYear = rangeEnd.getFullYear()
    const ticks = []
    for (let y = startYear; y <= endYear; y++) {
      ticks.push({ year: y, left: fraction(new Date(`${y}-01-01`)) })
    }

    return { lanes, ticks, rangeStart }
  }, [])

  return (
    <section id="trajectory" className="border-t border-line bg-base-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          label="TRAJECTORY"
          title="Career timeline"
          subtitle="Education and employment plotted to scale from the exact dates on record; bar length is proportional to duration."
        />

        <Reveal delay={0.1} className="overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="relative mb-2 h-5 border-b border-line">
              {ticks.map((t) => (
                <div
                  key={t.year}
                  className="absolute top-0 h-full border-l border-line pl-1.5 font-mono text-[10px] text-ink-faint"
                  style={{ left: `${t.left}%` }}
                >
                  {t.year}
                </div>
              ))}
            </div>

            <div className="space-y-8 pt-4">
              {lanes.map((lane) => (
                <div key={lane.key} className="grid grid-cols-[92px_1fr] items-center gap-4">
                  <div className="font-mono text-[10px] tracking-[0.15em] text-ink-faint">{lane.label}</div>
                  <div className="relative h-16">
                    {ticks.map((t) => (
                      <div key={t.year} className="absolute top-0 h-full border-l border-line/60" style={{ left: `${t.left}%` }} />
                    ))}
                    {lane.items.map((item) => (
                      <button
                        key={item.id}
                        onMouseEnter={() => setActive(item.id)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => setActive(item.id)}
                        onBlur={() => setActive(null)}
                        className="absolute top-1/2 -translate-y-1/2 text-left"
                        style={{ left: `${item.left}%`, width: `${item.width}%` }}
                      >
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'left' }}
                          className={`h-7 origin-left transition-colors ${
                            lane.key === 'work'
                              ? active === item.id
                                ? 'border-2 border-accent bg-accent/25'
                                : 'border-2 border-accent/70 bg-accent/10'
                              : active === item.id
                                ? 'border border-dashed border-ink-soft bg-ink-soft/10'
                                : 'border border-dashed border-ink-faint bg-transparent'
                          }`}
                        />
                        <div className="mt-1.5 whitespace-nowrap">
                          <div className="font-mono text-[11px] font-medium text-ink">
                            {item.org}
                            {item.isOngoing && <span className="ml-1 text-accent">·present</span>}
                          </div>
                          <div className="font-mono text-[10px] text-ink-faint">{item.title}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-[11px] text-ink-faint">
          <span>Range: {rangeStart.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} to present</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 border-2 border-accent bg-accent/25" />
            employment
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 border border-dashed border-ink-faint" />
            education
          </span>
        </div>
      </div>
    </section>
  )
}
