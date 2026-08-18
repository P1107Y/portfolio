import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlineArrowRight } from 'react-icons/hi'
import { profile, education } from '../data/content'
import headshot from '../assets/headshot.jpg'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="overview" className="relative pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs tracking-[0.2em] text-accent"
            >
              DATA SCIENTIST / AI-ML ENGINEER
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-serif mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-soft"
            >
              <span className="inline-flex items-center gap-1.5">
                <HiOutlineLocationMarker size={14} />
                {profile.location}
              </span>
              <span className="text-ink-faint">·</span>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                <HiOutlineMail size={14} />
                {profile.email}
              </a>
              <span className="text-ink-faint">·</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                Open to new roles
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-9 border-l-2 border-accent/40 pl-5"
            >
              <div className="font-mono text-[11px] tracking-[0.2em] text-ink-faint">ABSTRACT</div>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">{profile.summary}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#cases"
                className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 font-mono text-xs text-[var(--color-base)] transition-colors hover:bg-accent hover:border-accent"
              >
                View Case Studies
                <HiOutlineArrowRight size={13} />
              </a>
              <a
                href="#connect"
                className="inline-flex items-center gap-2 border border-line px-5 py-2.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent hover:text-accent"
              >
                Connect
              </a>
            </motion.div>
          </div>

          <Reveal delay={0.15} className="lg:justify-self-end">
            <div className="relative w-full max-w-[240px]">
              <div className="relative border border-line bg-panel p-2">
                <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-accent" />
                <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-accent" />
                <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-accent" />
                <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-accent" />
                <img
                  src={headshot}
                  alt="Portrait of Sai Pranay Yada"
                  className="aspect-[4/5] w-full object-cover grayscale-[15%]"
                  style={{ objectPosition: '50% 88%' }}
                />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 border border-line bg-panel">
          <div className="p-6">
            <div className="font-mono text-[11px] tracking-[0.2em] text-ink-faint">EDUCATION</div>
            <ul className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {education.map((edu) => (
                <li key={edu.id} className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-ink">{edu.degree}</p>
                    <p className="text-sm text-ink-soft">{edu.school}</p>
                  </div>
                  <span className="whitespace-nowrap font-mono text-xs tabular text-ink-faint">{edu.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
