import Section from './Section'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="rounded-2xl border border-white/10 bg-surface p-6 transition hover:-translate-y-1 hover:border-accent">
            <div className="mb-4 h-36 rounded-xl bg-bg" />
            <h3 className="text-xl font-semibold text-heading">{p.title}</h3>
            <p className="mt-2 text-sm">{p.description}</p>
            <p className="mt-3 text-sm text-accent">{p.tech.join(' · ')}</p>
            <div className="mt-4 flex gap-4 text-sm text-heading">
              <a href={p.live} className="hover:text-accent">Live demo ↗</a>
              <a href={p.code} className="hover:text-accent">Code ↗</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}