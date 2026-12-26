const L = '#B6FF4A'
const W = '#FFFFFF'
const G = '#D1D5DB'

// har line: [text, rang] ke tukde
const code = [
  [['const ', L], ['developer', W], [' = {', G]],
  [['  name: ', G], ["'Abdul Haleem'", L], [',', G]],
  [['  role: ', G], ["'Full stack'", L], [',', G]],
  [['  frontend: [', G], ["'React'", L], [', ', G], ["'Tailwind'", L], ['],', G]],
  [['  backend: [', G], ["'Node'", L], [', ', G], ["'Express'", L], ['],', G]],
  [['  database: ', G], ["'MongoDB'", L], [',', G]],
  [['}', G]],
  [['developer', W], ['.', G], ['build', L], ['()', G]],
]

export default function EditorScreen() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full font-mono">
      <rect width="320" height="200" fill="#111111" />

      {/* title bar */}
      <rect width="320" height="16" fill="#1F1F1F" />
      <circle cx="10" cy="8" r="3" fill={L} />
      <circle cx="20" cy="8" r="3" fill={G} />
      <circle cx="30" cy="8" r="3" fill="#555555" />
      <text x="160" y="11" textAnchor="middle" fontSize="7" fill={G}>portfolio - skills.js</text>

      {/* side icons */}
      <rect y="16" width="20" height="172" fill="#1A1A1A" />
      {[30, 50, 70, 90].map((y, i) => (
        <rect key={y} x="5" y={y} width="10" height="10" rx="2" fill="none" stroke={i === 0 ? L : '#777777'} />
      ))}

      {/* file list */}
      <rect x="20" y="16" width="60" height="172" fill="#171717" />
      <g fontSize="7" fill={G}>
        <text x="26" y="29" fontWeight="700">EXPLORER</text>
        <text x="26" y="43">▾ src</text>
        <text x="32" y="55">App.jsx</text>
        <text x="32" y="67" fill={L}>skills.js</text>
        <text x="32" y="79">index.css</text>
      </g>

      {/* tab */}
      <rect x="80" y="16" width="64" height="16" fill="#111111" />
      <rect x="80" y="16" width="64" height="1.5" fill={L} />
      <text x="90" y="27" fontSize="7" fill={W}>skills.js</text>

      {/* code */}
      <g fontSize="7.5">
        {code.map((line, i) => (
          <g key={i} className="type-line" style={{ animationDelay: `${i * 0.5}s` }}>
            <text x="86" y={46 + i * 16} fill="#666666">{i + 1}</text>
            <text x="100" y={46 + i * 16} style={{ whiteSpace: 'pre' }}>
              {line.map(([text, color], j) => (
                <tspan key={j} fill={color}>{text}</tspan>
              ))}
            </text>
          </g>
        ))}
      </g>
      <rect x="100" y="168" width="5" height="9" fill={L} className="animate-twinkle" />

      {/* status bar */}
      <rect y="188" width="320" height="12" fill={L} />
      <text x="8" y="196.5" fontSize="7" fontWeight="700" fill="#090909">main ✓   JavaScript</text>
    </svg>
  )
}