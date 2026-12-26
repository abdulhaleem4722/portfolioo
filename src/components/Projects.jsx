import Section from './Section'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-6">
        {projects.map((p) => (
          <article key={p.title} className="grid overflow-hidden rounded-2xl border border-white/10 bg-surface transition hover:border-accent md:grid-cols-2">
           <img src={p.image} alt={`${p.title} screenshot`} className="h-auto w-full self-center" />
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-heading">{p.title}</h3>
              <p className="mt-3 leading-relaxed">{p.description}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-full bg-bg px-3 py-1 text-xs text-accent">{t}</li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3">
                <a href={p.live} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-bg">
                  Live demo {'↗\uFE0E'}
                </a>
                <a href={p.code} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-heading hover:border-accent">
                  Code {'↗\uFE0E'}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}