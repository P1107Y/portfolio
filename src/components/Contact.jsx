import { HiOutlineMail, HiOutlineLocationMarker, HiOutlineArrowRight } from 'react-icons/hi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../data/content'

export default function Contact() {
  return (
    <section id="connect" className="border-t border-line bg-base-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="07" label="CONNECT" title="Open a channel" />

        <Reveal className="border border-line bg-panel">
          <div className="border-b border-line px-6 py-3 font-mono text-[11px] text-ink-faint">
            $ contact --scientist "{profile.name}"
          </div>
          <div className="grid gap-8 px-6 py-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="max-w-lg text-[15px] leading-relaxed text-ink-soft">
                Open to Data Scientist and AI/ML Engineer roles, and to conversations about
                applied ML, Generative AI, and analytics work.
              </p>
              <div className="mt-4 flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                <HiOutlineLocationMarker size={14} />
                {profile.location}
              </div>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 font-mono text-xs text-[var(--color-base)] transition-colors hover:bg-accent hover:border-accent"
            >
              <HiOutlineMail size={15} />
              {profile.email}
              <HiOutlineArrowRight size={13} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
