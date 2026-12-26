import { useEffect, useRef, useState } from 'react'

const glow = 'drop-shadow(0 0 14px #B6FF4A)'
const none = 'drop-shadow(0 0 0 transparent)'

export default function PowerOn({ total, children }) {
  const box = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(total)
      return
    }

    const animations = []
    const add = (el, frames, delay, duration) => {
      const a = el.animate(frames, { delay, duration, fill: 'both' })
      a.pause()
      animations.push(a)
    }

    box.current.querySelectorAll('svg').forEach((svg) => {
      // processor
      svg.querySelectorAll('rect[width="130"], rect[width="100"]').forEach((cpu) =>
        add(cpu, [{ filter: none }, { filter: glow }, { filter: none }], 0, 900),
      )

      // circuit lines processor se bahar banti hain
      svg.querySelectorAll('path:not(.signal)').forEach((path, i) => {
        const from = path.getAttribute('d').startsWith('M170 120') ? 1 : -1
        path.setAttribute('pathLength', '1')
        add(path, [
          { strokeDasharray: 1, strokeDashoffset: from },
          { strokeDasharray: 1, strokeDashoffset: 0 },
        ], 300 + i * 120, 500)
      })

      // chips ek ek karke jalti hain
      svg.querySelectorAll('rect[width="132"], rect[width="140"]').forEach((rect, i) =>
        add(rect.parentNode, [
          { opacity: 0.1, filter: none },
          { opacity: 1, filter: glow, offset: 0.3 },
          { opacity: 0.3, filter: none, offset: 0.5 },
          { opacity: 1, filter: glow, offset: 0.7 },
          { opacity: 1, filter: none },
        ], 700 + i * 180, 600),
      )

      // signals sab se aakhir mein
      svg.querySelectorAll('.signal').forEach((s) =>
        add(s, [{ opacity: 0 }, { opacity: 1 }], 700 + total * 180, 400),
      )
    })

    let timers = []
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
        animations.forEach((a) => a.play())
        timers.forEach(clearTimeout)
        timers = Array.from({ length: total }, (_, i) =>
          setTimeout(() => setCount(i + 1), 900 + i * 180),
        )
      } else if (!entry.isIntersecting) {
        // bahar jane par reset, taake dobara chale
        timers.forEach(clearTimeout)
        setCount(0)
        animations.forEach((a) => {
          a.pause()
          a.currentTime = 0
        })
      }
    }, { threshold: [0, 0.25] })

    observer.observe(box.current)

    return () => {
      observer.disconnect()
      timers.forEach(clearTimeout)
      animations.forEach((a) => a.cancel())
    }
  }, [total])

  return (
    <div ref={box}>
      <p className="mb-6 text-center font-mono text-sm text-accent">
        {count < total ? `> booting skills ${count}/${total}` : '> all systems online ✓'}
      </p>
      {children}
    </div>
  )
}