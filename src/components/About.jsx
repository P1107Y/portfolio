import { HiOutlineAcademicCap } from 'react-icons/hi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { education } from '../data/content'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <SectionHeading kicker="About" title="A bit about my background" />

      <div className="grid gap-12 md:grid-cols-5">
        <Reveal delay={0.1} className="md:col-span-3">
          <p className="text-base leading-relaxed text-ink-soft">
            I&apos;m a Data Scientist and AI/ML Engineer with 3+ years of experience building
            end-to-end machine learning, deep learning, and Generative AI systems across
            healthcare and technology. My work spans predictive modeling and statistical
            analysis to LLM-powered applications using RAG, prompt engineering, and
            fine-tuning, turning messy data into models and products that hold up in
            production.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            I care about the full lifecycle: clean data pipelines, rigorous evaluation,
            clear stakeholder communication, and models that are monitored and maintained
            after they ship, not just accurate on a notebook.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-2">
          <div className="rounded-2xl border border-line bg-card p-6">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-ink">
              <HiOutlineAcademicCap className="text-accent" size={20} />
              Education
            </div>
            <ul className="space-y-5">
              {education.map((edu) => (
                <li key={edu.school}>
                  <p className="text-sm font-medium text-ink">{edu.degree}</p>
                  <p className="text-sm text-ink-soft">{edu.school}</p>
                  <p className="mt-1 text-xs text-accent">{edu.period}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
