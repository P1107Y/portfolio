import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { certifications } from '../data/content'

export default function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="06" label="CERTIFICATIONS" title="Certifications" />

        <Reveal className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <div key={cert} className="flex items-center gap-3 bg-panel px-5 py-4">
              <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-sm text-ink-soft">{cert}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
