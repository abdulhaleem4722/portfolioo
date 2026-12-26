import { skills } from '../data/content'

// har group aur chip ki jagah calculate karna
let y = 150
const groups = Object.entries(skills).map(([title, items]) => {
  const labelY = y + 12
  y += 24
  const chips = items.map((name, i) => ({
    name,
    x: i % 2 === 0 ? 8 : 192,
    y: y + Math.floor(i / 2) * 54,
  }))
  y += Math.ceil(items.length / 2) * 54 + 14
  return { title, labelY, chips }
})

const height = y
const trunk = `M170 120V${height - 48}`

const Trace = ({ d }) => (
  <>
    <path d={d} fill="none" strokeWidth="2" strokeOpacity="0.25" className="stroke-accent" />
    <path d={d} fill="none" strokeWidth="3" strokeLinecap="round" className="signal stroke-accent" />
  </>
)

export default function MobileBoard() {
  return (
    <svg viewBox={`0 0 340 ${height}`} className="mx-auto block h-auto w-full max-w-[340px] md:hidden">
      <Trace d={trunk} />

      {/* processor */}
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} className="fill-text">
          <rect x={129 + i * 13} y="8" width="4" height="116" />
          <rect x="112" y={27 + i * 13} width="116" height="4" />
        </g>
      ))}
      <rect x="120" y="16" width="100" height="100" rx="12" className="fill-surface stroke-accent" />
      <text x="170" y="65" textAnchor="middle" fontSize="28" fontWeight="800" className="fill-accent">AH</text>
      <text x="170" y="88" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-heading">Full stack</text>

      {groups.map((g) => (
        <g key={g.title}>
          <rect x="85" y={g.labelY - 14} width="170" height="20" className="fill-bg" />
          <text x="170" y={g.labelY} textAnchor="middle" fontSize="13" fontWeight="700" className="fill-accent">
            {g.title}
          </text>

          {g.chips.map((c) => (
            <g key={c.name}>
              <Trace d={c.x < 170 ? `M148 ${c.y + 20}H170` : `M192 ${c.y + 20}H170`} />
              <rect x={c.x} y={c.y} width="140" height="40" rx="10" className="fill-surface stroke-accent/40" />
              <text x={c.x + 70} y={c.y + 25} textAnchor="middle" fontSize="14" fontWeight="600" className="fill-heading">
                {c.name}
              </text>
              <circle cx="170" cy={c.y + 20} r="3.5" className="fill-accent" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}