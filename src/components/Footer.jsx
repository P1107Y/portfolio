import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-sm text-ink-soft sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">
          {profile.email}
        </a>
      </div>
    </footer>
  )
}
