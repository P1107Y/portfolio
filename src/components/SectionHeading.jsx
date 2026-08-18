import Reveal from './Reveal'

export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-ink-faint">
        <span className="text-accent">{index}</span>
        <span>{label}</span>
      </div>
      <h2 className="font-serif mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-ink-soft">{subtitle}</p>}
    </Reveal>
  )
}
