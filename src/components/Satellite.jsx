export default function Satellite() {
  const panel = (x) => (
    <g transform={`translate(${x} 22)`}>
      <rect width="50" height="26" fill="#1E3A8A" stroke="#D1D5DB" strokeWidth="1.5" />
      <path d="M10 0V26M20 0V26M30 0V26M40 0V26M0 13H50" stroke="#60A5FA" strokeWidth="0.6" />
    </g>
  )

  return (
    <div className="satellite pointer-events-none absolute left-0 top-[42%] z-10 lg:top-[12%]">
      <svg viewBox="0 0 160 70" className="w-24 lg:w-36" aria-hidden="true">
        {panel(2)}
        {panel(108)}
        <path d="M52 35H108" stroke="#9CA3AF" strokeWidth="3" />
        <rect x="64" y="20" width="32" height="30" rx="3" fill="#D4A017" stroke="#FDE68A" />
        <path d="M64 30H96M64 40H96M74 20V50M86 20V50" stroke="#A16207" strokeWidth="0.8" />
        <path d="M80 50V57" stroke="#9CA3AF" strokeWidth="2" />
        <path d="M68 66Q80 50 92 66Z" fill="#E5E7EB" />
        <path d="M80 20V8" stroke="#9CA3AF" strokeWidth="1.5" />
        <circle cx="80" cy="7" r="2.5" fill="#EF4444" className="animate-twinkle" />
      </svg>
    </div>
  )
}