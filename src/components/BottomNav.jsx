import { useEffect, useState } from 'react'
import { Rocket, Fingerprint, Cpu, Blocks, WandSparkles, Send } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home', Icon: Rocket },
  { id: 'about', label: 'About', Icon: Fingerprint },
  { id: 'skills', label: 'Skills', Icon: Cpu },
  { id: 'projects', label: 'Projects', Icon: Blocks },
  { id: 'services', label: 'Services', Icon: WandSparkles },
]

export default function BottomNav() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-white/15 bg-surface/95 p-1.5 shadow-xl shadow-black/50 backdrop-blur sm:gap-2">
    {links.map(({ id, label, Icon }) => (
  <a
    key={id}
    href={`#${id}`}
    aria-label={label}
    title={label}
    className={`group flex h-10 items-center rounded-xl px-2.5 text-sm font-semibold transition-colors sm:h-11 sm:px-3.5 ${
      active === id ? 'bg-accent text-bg' : 'text-text hover:bg-white/10 hover:text-heading'
    }`}
  >
    <Icon size={19} className="shrink-0" />
    <span
      className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
        active === id
          ? 'ml-2 max-w-24 opacity-100'
          : 'max-w-0 opacity-0 group-hover:ml-2 group-hover:max-w-24 group-hover:opacity-100'
      }`}
    >
      {label}
    </span>
  </a>
))}

      <a
        href="#contact"
        aria-label="Contact"
        className={`flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition hover:opacity-85 sm:h-11 sm:px-4 ${
          active === 'contact' ? 'bg-accent text-bg' : 'bg-heading text-bg'
        }`}
      >
        <Send size={18} />
        <span className="hidden sm:inline">Contact</span>
      </a>
    </nav>
  )
}