import { useEffect, useState } from 'react'

const random = (min, max) => min + Math.random() * (max - min)

export default function Meteors() {
  const [batch, setBatch] = useState([])

  useEffect(() => {
    let timer
    const spawn = () => {
      const count = Math.floor(random(1, 4)) // 1, 2 ya 3
      setBatch(
        Array.from({ length: count }, () => ({
          id: Math.random(),
          top: random(0, 35),
          left: random(35, 100),
          delay: random(0, 0.6),
        })),
      )
      timer = setTimeout(spawn, random(2200, 4500))
    }
    spawn()
    return () => clearTimeout(timer)
  }, [])

  return batch.map((m) => (
    <span
      key={m.id}
      className="meteor absolute h-0.5 w-28 rounded-full bg-gradient-to-r from-white to-transparent"
      style={{ top: `${m.top}%`, left: `${m.left}%`, animationDelay: `${m.delay}s` }}
    />
  ))
}