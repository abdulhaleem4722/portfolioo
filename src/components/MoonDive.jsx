import { useEffect, useRef } from 'react'
import Hero from './Hero'
import { about , highlights} from '../data/content'
import { site } from '../data/site'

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
         <div className="portal-content w-full max-w-3xl pb-16 text-center">
  <h2 className="mb-4 text-3xl font-bold text-heading md:text-5xl">
    About me<span className="text-accent">.</span>
  </h2>

  {about.map((line) => (
    <p key={line} className="mb-3 text-sm leading-relaxed md:text-lg">{line}</p>
  ))}

  <div className="my-5 grid grid-cols-3 gap-2 md:gap-4">
    {highlights.map((h) => (
      <div key={h.label} className="rounded-xl border border-white/10 bg-surface p-3">
        <p className="text-sm font-bold text-accent md:text-xl">{h.value}</p>
        <p className="mt-1 text-xs">{h.label}</p>
      </div>
    ))}
  </div>

  <a
    href={site.resume}
    download
    className="inline-block rounded-full bg-accent px-6 py-2.5 font-bold text-bg"
  >
    Download CV ↓
  </a>
</div>
        </div>
      </div>

      {/* navbar ka "About" link yahan le kar aata hai */}
      <div id="about" className="pointer-events-none absolute top-[140svh] h-svh w-full" />
    </section>
  )
}