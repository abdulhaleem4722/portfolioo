import { useEffect, useRef, useState } from 'react'

export default function LaunchScene() {
  const ref = useRef(null)
  const [step, setStep] = useState('3')

  useEffect(() => {
    let timers = []
    const later = (ms, fn) => timers.push(setTimeout(fn, ms))
    const reset = () => {
      timers.forEach(clearTimeout)
      timers = []
    }

    const observer = new IntersectionObserver(([entry]) => {
      // sirf upar se neeche aate waqt launch ho
      if (entry.intersectionRatio >= 0.6 && entry.boundingClientRect.top > 0) {
        if (timers.length) return
        later(400, () => ref.current.scrollIntoView({ behavior: 'smooth' }))
        later(900, () => setStep('2'))
        later(1600, () => setStep('1'))
        later(2300, () => setStep('Liftoff!'))
        later(3500, () =>
          document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }),
        )
      } else if (!entry.isIntersecting) {
        reset()
        setStep('3')
      }
    }, { threshold: [0, 0.6] })

    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      reset()
    }
  }, [])

  const firing = step === '1' || step === 'Liftoff!'
  const go = step === 'Liftoff!'

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="flex h-svh flex-col items-center justify-center overflow-hidden motion-reduce:hidden"
    >
      <p className="text-lg font-semibold text-heading">Launching my projects</p>
      <p className="mt-1 font-mono text-5xl font-extrabold text-accent">{step}</p>

      <div className={`rocket mt-6 ${go ? 'go' : ''}`}>
        <svg viewBox="0 0 100 170" className={`h-[32svh] ${firing ? 'shake' : ''}`}>
          {firing && (
            <g className="flame">
              <path d="M36 122Q50 185 64 122Z" fill="#B6FF4A" />
              <path d="M43 122Q50 158 57 122Z" fill="#FFFFFF" />
            </g>
          )}
          <path d="M31 85L12 125L33 115Z M69 85L88 125L67 115Z" fill="#B6FF4A" />
          <path d="M50 4C74 28 74 80 68 118H32C26 80 26 28 50 4Z" fill="#D1D5DB" />
          <circle cx="50" cy="52" r="12" fill="#090909" stroke="#B6FF4A" strokeWidth="4" />
          <rect x="38" y="116" width="24" height="8" rx="2" fill="#555555" />
        </svg>
      </div>

      {/* dhuan aur launch pad */}
      <div className="relative h-1 w-56 rounded-full bg-accent">
        {[-90, -45, 0, 45, 90].map((x) => (
          <span
            key={x}
            className={`absolute left-1/2 top-0 -ml-6 -mt-6 size-12 rounded-full bg-text opacity-0 ${go ? 'smoke' : ''}`}
            style={{ translate: `${x}px 0` }}
          />
        ))}
      </div>
    </div>
  )
}