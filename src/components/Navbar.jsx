import { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

const links = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const ids = ['home', 'about', 'education', 'projects', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[92%] max-w-4xl -translate-x-1/2">
      <div className="flex items-center justify-between rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 backdrop-blur dark:border-blue-500/30 dark:bg-black/60">
        <a href="#home" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-lg font-bold">
            Prasanna Dey
            <span className="hidden sm:inline">
              <span className="mx-2 text-slate-400 dark:text-gray-500">|</span>Portfolio
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 md:gap-4">
          <ul className="hidden gap-5 text-sm text-slate-600 md:flex dark:text-gray-300">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`transition ${
                    active === link.href.slice(1)
                      ? 'text-blue-500 dark:text-blue-400'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-200 md:hidden dark:text-gray-300 dark:hover:bg-white/10"
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="mt-2 rounded-xl border border-slate-300 bg-white/90 p-2 backdrop-blur md:hidden dark:border-blue-500/30 dark:bg-black/85">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-slate-100 dark:hover:bg-white/10 ${
                  active === link.href.slice(1)
                    ? 'text-blue-500 dark:text-blue-400'
                    : 'text-slate-700 dark:text-gray-200'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}