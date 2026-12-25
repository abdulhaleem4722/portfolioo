import { useEffect, useRef } from 'react'
import Hero from './Hero'
import { about } from '../data/content'

const clamp = (n) => Math.min(Math.max(n, 0), 1)

export default function MoonDive() {
  const ref = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    const onScroll = () => {
      let p = clamp(window.scrollY / (window.innerHeight * 1.4))
      if (reduced.matches) p = p > 0.5 ? 1 : 0
      ref.current.style.setProperty('--p', p)
      ref.current.style.setProperty('--q', clamp((p - 0.55) / 0.45)) // darwaza
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="home" ref={ref} className="relative h-[270svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Hero />

        <div className="portal absolute inset-0 z-40 flex items-center justify-center bg-bg px-6">
          <div className="portal-content max-w-2xl text-center">
            <h2 className="mb-6 text-4xl font-bold text-heading md:text-5xl">
              About me<span className="text-accent">.</span>
            </h2>
            <p className="text-lg leading-relaxed">{about}</p>
          </div>
        </div>
      </div>

      {/* navbar ka "About" link yahan le kar aata hai */}
      <div id="about" className="pointer-events-none absolute top-[140svh] h-svh w-full" />
    </section>
  )
}