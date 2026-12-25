import { useEffect, useRef } from 'react'
import Hero from './Hero'

export default function MoonDive() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onScroll = () => {
      const el = ref.current
      const distance = el.offsetHeight - window.innerHeight
      const p = Math.min(Math.max(window.scrollY / distance, 0), 1)
      el.style.setProperty('--p', p)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" ref={ref} className="relative h-[160vh] lg:h-[200vh]">
      <div className="sticky top-0 overflow-hidden">
        <Hero />
        <div className="dive-fade pointer-events-none absolute inset-0 z-30 bg-bg" />
      </div>
    </section>
  )
}