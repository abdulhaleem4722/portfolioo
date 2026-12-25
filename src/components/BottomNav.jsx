import { useEffect, useState } from 'react'
import { site } from '../data/site'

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
    <nav className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-white/10 bg-surface/90 p-1.5 backdrop-blur">
      {site.links.map(({ label, id }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`rounded-full px-3 py-2 text-sm font-medium transition sm:px-5 ${
            active === id ? 'bg-accent text-bg' : 'text-text hover:text-heading'
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  )
}