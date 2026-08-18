import { useEffect, useState } from 'react'
import { HiOutlineSun, HiOutlineMoon, HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { useTheme } from '../hooks/useTheme'

const links = [
  { href: '#overview', label: 'Overview', short: 'Overview', index: '00' },
  { href: '#trajectory', label: 'Trajectory', short: 'Trajectory', index: '01' },
  { href: '#pipeline', label: 'Pipeline', short: 'Pipeline', index: '02' },
  { href: '#matrix', label: 'Matrix', short: 'Matrix', index: '03' },
  { href: '#cases', label: 'Case Studies', short: 'Cases', index: '04' },
  { href: '#papers', label: 'Papers', short: 'Papers', index: '05' },
  { href: '#certifications', label: 'Certifications', short: 'Certs', index: '06' },
  { href: '#connect', label: 'Connect', short: 'Connect', index: '07' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-line bg-base/90 backdrop-blur-sm' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#overview" className="whitespace-nowrap font-mono text-sm font-medium tracking-tight text-ink">
          SAI PRANAY YADA
          <span className="ml-2 hidden text-ink-faint xl:inline">/ data-scientist</span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-center gap-1 whitespace-nowrap rounded-sm px-2 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:text-accent"
            >
              <span className="text-ink-faint group-hover:text-accent">{link.index}</span>
              {link.short}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center border border-line text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            {theme === 'dark' ? <HiOutlineSun size={15} /> : <HiOutlineMoon size={15} />}
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-8 w-8 items-center justify-center border border-line text-ink-soft lg:hidden"
          >
            {open ? <HiOutlineX size={16} /> : <HiOutlineMenu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-base px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-1.5 font-mono text-sm text-ink-soft hover:text-accent"
              >
                <span className="text-ink-faint">{link.index}</span>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
