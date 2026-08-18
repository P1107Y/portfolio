import { HiOutlineExternalLink } from 'react-icons/hi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { publications } from '../data/content'

export default function Publications() {
  return (
    <section id="papers" className="border-t border-line bg-base-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" label="PAPERS" title="Publications" />

        <div className="space-y-5">
          {publications.map((pub, i) => (
            <Reveal key={pub.id} delay={i * 0.08}>
              <div className="border border-line bg-panel p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <span className="font-mono text-xs text-ink-faint">[{i + 1}]</span>
                    <h3 className="font-serif mt-1 text-lg font-semibold leading-snug text-ink">{pub.title}</h3>
                    <p className="mt-2 font-mono text-xs text-ink-faint">
                      {pub.venue} <span className="text-accent">· {pub.year}</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pub.detail}</p>
                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                      >
                        View on IEEE Xplore
                        <HiOutlineExternalLink size={13} />
                      </a>
                    )}
                  </div>
                  {pub.metric && (
                    <span className="whitespace-nowrap border border-accent/40 bg-accent-soft px-2.5 py-1.5 font-mono text-[11px] tabular text-accent">
                      {pub.metric.value} {pub.metric.label}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
