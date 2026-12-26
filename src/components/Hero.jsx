import { useState } from 'react'
import { site } from '../data/site'
import Portrait from './Portrait'
import Meteors from './Meteors'
import Satellite from './Satellite'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
// 90 taare, har refresh par same jagah
const stars = Array.from({ length: 90 }, (_, i) => [
  (i * 61.8) % 100,
  (i * 37.3 + (i % 7) * 5) % 68,
  i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
])
const craters = [
  [18, 25, 17], [68, 18, 11], [73, 48, 21], [15, 62, 10],
  [46, 7, 7], [62, 72, 8], [8, 46, 5],
]

// mouse ke saath layer kitna hile
const move = (n) => ({
  translate: `calc(var(--x, 0) * ${n}px) calc(var(--y, 0) * ${n}px)`,
})

export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false)

  const parallax = (e) => {
    const el = e.currentTarget
    el.style.setProperty('--x', e.clientX / window.innerWidth - 0.5)
    el.style.setProperty('--y', e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section
    
      onMouseMove={parallax}
      className="relative h-svh min-h-[600px] overflow-hidden bg-bg"
    >
    {stars.map(([x, y, size], i) => (
  <span
    key={i}
    className="absolute animate-twinkle rounded-full bg-white"
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: size,
      height: size,
      animationDelay: `${(i % 12) * 0.25}s`,
    }}
  />
))}

<Meteors />
<Satellite />

      {/* Chaand */}
      <div  className="dive-moon absolute inset-x-0 bottom-[20%] flex justify-center" style={move(-15)}>
        <div className="relative aspect-square w-[min(85vw,34rem,68vh)] rounded-full bg-text shadow-[0_0_80px_rgba(209,213,219,0.25)]">
          {craters.map(([x, y, s], i) => (
            <span
              key={i}
              className="absolute aspect-square rounded-full bg-black/15"
              style={{ left: `${x}%`, top: `${y}%`, width: `${s}%` }}
            />
          ))}
        </div>
      </div>

      {/* Grid wali zameen */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      className="dive-ground absolute bottom-0 h-[30%] w-full border-t border-accent bg-bg stroke-accent"
        aria-hidden="true"
      >
        {Array.from({ length: 17 }, (_, i) => i - 8).map((i) => (
          <line
            key={i} x1={50 + i * 4} y1="0" x2={50 + i * 18} y2="100"
            strokeOpacity="0.25" vectorEffect="non-scaling-stroke"
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i} x1="0" y1="0" x2="100" y2="0" className="grid-line"
            vectorEffect="non-scaling-stroke"
            style={{ animationDelay: `${i * -0.8}s` }}
          />
        ))}
      </svg>

      {/* Photo */}
<div className="dive-photo pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
  <Portrait />
</div>

      {/* Top bar */}
      <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="text-xl font-bold text-heading">
          {site.name}<span className="text-accent">.</span>
        </span>
        <a href={site.resume} target="_blank" rel="noreferrer" className="text-heading hover:text-accent">
          Résumé ↗
        </a>
      </header>

      {/* Intro */}
     {/* Intro */}
<div className="dive-text absolute left-6 top-24 z-20 max-w-sm animate-rise md:left-12 lg:top-[28%]">
  <h1 className="whitespace-nowrap text-4xl font-bold text-heading lg:text-5xl">{site.name}</h1>
  <p className="mt-2 text-xl font-semibold text-accent">{site.role}</p>
  <p className="mt-3">{site.tagline}</p>

 <div className="mt-5">
  <a
    href="#projects"
    className="inline-block rounded-full bg-accent px-6 py-3 font-bold text-bg transition hover:scale-105"
  >
    See my work →
  </a>

  <div className="mt-4 flex gap-3">
    {[
      ['GitHub', site.github, FaGithub],
      ['LinkedIn', site.linkedin, FaLinkedin],
      ['Email', 'mailto:abdulhaleem47211@gmail.com', FaEnvelope],
    ].map(([label, url, Icon]) => (
      <a
        key={label}
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        title={label}
        className="flex size-11 items-center justify-center rounded-full border border-white/25 text-heading transition hover:border-accent hover:text-accent"
      >
        <Icon size={20} />
      </a>
    ))}
  </div>
</div>
</div>

     <div className="dive-text absolute right-12 top-[38%] z-20 hidden animate-rise text-right [animation-delay:200ms] lg:block">
        <p><span className="text-accent">●</span> Open to work</p>
        <p className="mt-2">Remote worldwide</p>
      </div>
    </section>
  )
}