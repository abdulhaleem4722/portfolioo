import Section from './Section'
import { services } from '../data/content'

export default function Services() {
  return (
    <Section id="services" title="What I can build">
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="border-t border-accent pt-4">
            <h3 className="text-xl font-semibold text-heading">{s.title}</h3>
            <p className="mt-2">{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}