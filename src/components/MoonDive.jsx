import { useEffect, useRef } from 'react'
import Hero from './Hero'
import Envelope from './Envelope'
import { about, highlights } from '../data/content'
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
      ref.current.style.setProperty('--q', clamp((p - 0.4) / 0.2)) // darwaza
      ref.current.style.setProperty('--e', clamp((p - 0.6) / 0.4)) // envelope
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
          <Envelope>
            <div className="absolute -top-3 left-1/2 z-10 h-6 w-28 -translate-x-1/2 -rotate-2 bg-accent/90" />
            <div className="paper px-5 py-7 text-center text-bg md:px-12 md:py-9">
              <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
                <span className="bg-accent px-2">About me</span>
              </h2>

              {about.map((line) => (
                <p key={line} className="mb-3 text-sm leading-7 md:text-base md:leading-8">{line}</p>
              ))}

              <div className="my-4 grid grid-cols-3 gap-2 border-y-2 border-dashed border-bg/25 py-3">
                {highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-sm font-extrabold md:text-lg">{h.value}</p>
                    <p className="text-xs">{h.label}</p>
                  </div>
                ))}
              </div>

              <a href={site.resume} download className="inline-block rounded-full bg-bg px-6 py-2.5 font-bold text-accent">
                Download CV ↓
              </a>
            </div>
          </Envelope>
        </div>
      </div>

      <div id="about" className="pointer-events-none absolute top-[140svh] h-svh w-full" />
    </section>
  )
}