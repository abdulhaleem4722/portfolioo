import { useState } from 'react'
import Section from './Section'
import { projects } from '../data/content'
import { FaGithub, FaGlobe } from 'react-icons/fa'

function ProjectCard({ p }) {
  const [current, setCurrent] = useState(0)

  return (
    <article className="grid overflow-hidden rounded-2xl border border-white/10 bg-surface transition-colors hover:border-accent lg:grid-cols-2">
      <div className="self-center p-4">
        <img
          src={p.images[current].src}
          alt={`${p.title} ${p.images[current].label} screen`}
          className="aspect-video w-full rounded-xl object-cover"
        />

        <div className="mt-3 flex justify-center gap-3">
          {p.images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setCurrent(i)}
              aria-pressed={current === i}
              className={`w-28 overflow-hidden rounded-lg border-2 ${current === i ? 'border-accent' : 'border-white/10 opacity-60'}`}
            >
              <img src={img.src} alt="" className="aspect-video w-full object-cover" />
              <span className="block py-1 text-xs text-heading">{img.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 md:p-8">
        <h3 className="text-2xl font-bold text-heading">{p.title}</h3>

        {p.description.map((line) => (
          <p key={line} className="mt-3 text-sm leading-relaxed">{line}</p>
        ))}

        <ul className="mt-4 space-y-1.5 text-sm">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2">
              <span className="text-accent">✓</span>{f}
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full bg-bg px-3 py-1 text-xs text-accent">{t}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-bg transition hover:scale-105"
            >
              <FaGlobe size={16} />
              Live demo
            </a>
          )}

          {p.code && (
            <a
              href={p.code}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-heading transition hover:border-accent hover:text-accent"
            >
              <FaGithub size={16} />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </Section>
  )
}