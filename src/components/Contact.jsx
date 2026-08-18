import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi'
import Reveal from './Reveal'
import { profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-card px-8 py-16 text-center sm:px-16">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-float absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <span className="text-sm font-semibold uppercase tracking-wide text-accent">
          Contact
        </span>
        <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Let&apos;s build something with data.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          I&apos;m always open to discussing new roles, collaborations, or interesting
          problems in ML and Generative AI.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30"
          >
            <HiOutlineMail size={16} />
            {profile.email}
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-soft">
          <HiOutlineLocationMarker size={16} />
          {profile.location}
        </div>
      </Reveal>
    </section>
  )
}
