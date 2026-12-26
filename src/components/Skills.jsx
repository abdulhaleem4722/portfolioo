import { useState } from 'react'
import Section from './Section'
import { skills } from '../data/content'
import MobileBoard from './MobileBoard'
import PowerOn from './PowerOn'

const [front, back, tools] = Object.values(skills)

// har chip ki jagah aur processor tak us ki line
const chips = [
  ...front.map((name, i) => ({
    name, x: 40, y: 10 + i * 58,
    path: `M172 ${30 + i * 58}H${210 + i * 8}V${98 + i * 26}H270`,
  })),
  ...back.map((name, i) => ({
    name, x: 508, y: 10 + i * 58,
    path: `M508 ${30 + i * 58}H${470 - i * 8}V${98 + i * 26}H410`,
  })),
  ...tools.map((name, i) => ({
    name, x: 46 + i * 152, y: 315,
    path: `M${112 + i * 152} 315V${i === 0 || i === 3 ? 302 : 292}H${295 + i * 30}V225`,
  })),
]

export default function Skills() {
  const [active, setActive] = useState(null)

  return (
    <Section id="skills" title="My skills">
      {/* Desktop: motherboard */}
      <PowerOn total={chips.length}>
      <svg viewBox="0 -30 680 420"className="mx-auto hidden max-h-[62vh] w-full md:block">
        {chips.map((c, i) => (
          <g key={c.name}>
            <path d={c.path} fill="none" strokeWidth="2" className="stroke-accent"
              strokeOpacity={active === c.name ? 1 : 0.2} />
            <path d={c.path} fill="none" strokeWidth="3" strokeLinecap="round"
              className="signal stroke-accent" style={{ animationDelay: `${i * -0.37}s` }} />
          </g>
        ))}

        {chips.map((c) => (
          <g key={c.name} tabIndex="0" className="cursor-pointer outline-none"
            onMouseEnter={() => setActive(c.name)} onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(c.name)} onBlur={() => setActive(null)}>
            <rect x={c.x} y={c.y} width="132" height="40" rx="10"
              className={active === c.name ? 'fill-accent stroke-accent' : 'fill-surface stroke-white/15'} />
            <text x={c.x + 66} y={c.y + 25} textAnchor="middle" fontSize="13" fontWeight="600"
              className={active === c.name ? 'fill-bg' : 'fill-heading'}>
              {c.name}
            </text>
          </g>
        ))}

        {/* processor */}
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} className="fill-text">
            <rect x={278 + i * 15} y="75" width="5" height="150" />
            <rect x="265" y={88 + i * 15} width="150" height="5" />
          </g>
        ))}
        <rect x="275" y="85" width="130" height="130" rx="14" strokeWidth={active ? 4 : 1}
          className="fill-surface stroke-accent" />
        <rect x="287" y="97" width="106" height="106" rx="8" className="fill-bg stroke-white/10" />
        <text x="340" y="142" textAnchor="middle" fontSize="34" fontWeight="800" className="fill-accent">AH</text>
        <text x="340" y="170" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-heading">
          {active ?? 'Full stack'}
        </text>
        <text x="340" y="188" textAnchor="middle" fontSize="11" className="fill-text">developer</text>

        <g textAnchor="middle" fontSize="13" fontWeight="600" className="fill-accent">
          <text x="106" y="0">Frontend</text>
          <text x="574" y="0">Backend</text>
          <text x="340" y="382">Database and tools</text>
        </g>
      </svg>

      {/* Mobile: processor aur 2 columns mein chips */}
   <MobileBoard />
   </PowerOn>
    </Section>
  )
}