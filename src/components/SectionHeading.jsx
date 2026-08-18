import Reveal from './Reveal'

export default function SectionHeading({ kicker, title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <span className="text-sm font-semibold uppercase tracking-wide text-accent">
        {kicker}
      </span>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-ink-soft">{subtitle}</p>}
    </Reveal>
  )
}
