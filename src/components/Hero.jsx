import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineMail, HiOutlineArrowDown } from 'react-icons/hi'
import { profile } from '../data/content'
import headshot from '../assets/headshot.jpg'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div
          className="animate-float absolute -right-16 top-1/2 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
          style={{ animationDelay: '2s' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-[size:56px_56px] opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm text-ink-soft"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to new opportunities · {profile.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl"
          >
            Hi, I&apos;m {profile.name.split(' ')[0]} {profile.name.split(' ')[1]}.
            <br />
            <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-gradient-to-r from-accent to-fuchsia-400 bg-clip-text text-transparent"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-ink-soft"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30"
            >
              View Projects
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <HiOutlineMail size={16} />
              Get in touch
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xs lg:max-w-sm"
        >
          <div className="animate-float absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-accent/30 to-fuchsia-400/20 blur-2xl" />
          <div className="aspect-square overflow-hidden rounded-[2rem] border border-line bg-card p-2 shadow-2xl shadow-accent/10">
            <img
              src={headshot}
              alt="Portrait of Sai Pranay Yada"
              className="h-full w-full rounded-[1.5rem] object-cover"
              style={{ objectPosition: '50% 88%' }}
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-soft"
        aria-label="Scroll to About"
      >
        <HiOutlineArrowDown size={20} />
      </motion.a>
    </section>
  )
}
