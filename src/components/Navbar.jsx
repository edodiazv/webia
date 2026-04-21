import { useEffect, useState } from 'react'
import { Moon, Sparkles, Sun } from 'lucide-react'

const links = [
  { href: '#hero', label: 'Inicio' },
  { href: '#features', label: 'Características' },
  { href: '#use-cases', label: 'Casos de uso' },
]

function Navbar() {
  const [isDark, setIsDark] = useState(() => localStorage.theme !== 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2 text-sm font-semibold tracking-wider text-violet-500 dark:text-violet-300">
          <Sparkles size={18} />
          WEBIA AI
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-700 transition hover:text-violet-600 dark:text-slate-200 dark:hover:text-cyan-300">
              {link.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label="Cambiar modo"
          onClick={() => setIsDark((value) => !value)}
          className="rounded-full border border-violet-400/40 bg-violet-500/10 p-2 text-violet-700 transition hover:bg-violet-500/20 dark:text-cyan-200"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
