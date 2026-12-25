import Section from './Section'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="rounded-2xl border border-white/10 bg-surface p-6">
            <h3 className="mb-4 font-semibold text-accent">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="rounded-full bg-bg px-3 py-1 text-sm">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}