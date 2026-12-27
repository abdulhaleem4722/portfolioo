import Section from './Section'
import { services } from '../data/content'

export default function Services() {
  return (
    <Section id="services" title="What I can build">
      <ul className="grid gap-x-10 md:grid-cols-2">
        {services.map((s, i) => (
          <li key={s.title} className="group flex gap-4 border-t border-white/10 py-5 transition-colors hover:border-accent">
            <span className="w-7 shrink-0 text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="text-lg font-semibold text-heading transition-colors group-hover:text-accent">{s.title}</h3>
              <p className="mt-1 text-sm">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <a href="#contact" className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-bold text-bg">
        Start a project →
      </a>
    </Section>
  )
}