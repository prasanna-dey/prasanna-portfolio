import { useEffect, useState } from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label="Toggle theme"
      className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-200 dark:text-gray-300 dark:hover:bg-white/10"
    >
      {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
    </button>
  )
}