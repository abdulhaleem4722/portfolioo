import { useEffect, useState } from 'react'
import { Rocket, Fingerprint, Cpu, Blocks, WandSparkles, Send } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home', Icon: Rocket },
  { id: 'about', label: 'About', Icon: Fingerprint },
  { id: 'skills', label: 'Skills', Icon: Cpu },
  { id: 'projects', label: 'Projects', Icon: Blocks },
  { id: 'services', label: 'Services', Icon: WandSparkles },
  { id: 'contact', label: 'Contact', Icon: Send },
]

export default function BottomNav() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 5
      let current = 'home'
      links.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) current = id
      })
      if (atBottom) current = 'contact'
      setActive(current)
      if (window.location.hash !== `#${current}`) {
        history.replaceState(null, '', `#${current}`)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed bottom-3 left-1/2 z-50 flex w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-0.5 rounded-2xl border border-white/15 bg-surface/95 p-1 shadow-xl shadow-black/50 backdrop-blur sm:gap-2 sm:p-1.5">
      {links.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          className={`group flex h-9 items-center rounded-xl px-2 text-xs font-semibold transition-colors sm:h-11 sm:px-3.5 sm:text-sm ${
            active === id
              ? 'bg-accent text-bg'
              : id === 'contact'
                ? 'bg-heading text-bg'
                : 'text-text hover:bg-white/10 hover:text-heading'
          }`}
        >
          <Icon size={18} className="shrink-0" />
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 max-[359px]:hidden ${
              active === id
                ? 'ml-1.5 max-w-24 opacity-100'
                : 'max-w-0 opacity-0 sm:group-hover:ml-2 sm:group-hover:max-w-24 sm:group-hover:opacity-100'
            }`}
          >
            {label}
          </span>
        </a>
      ))}
    </nav>
  )
}