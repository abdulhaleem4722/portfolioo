import { useEffect, useRef } from 'react'

const clamp = (n) => Math.min(Math.max(n, 0), 1)

export default function LaptopScene() {
  const ref = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      const p = clamp(-el.getBoundingClientRect().top / (window.innerHeight * 0.9))
      el.style.setProperty('--o', clamp(p * 2))      // laptop khulna
      el.style.setProperty('--z', clamp(p * 2 - 1))  // andar jana
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="relative -mb-[30svh] h-[220svh] motion-reduce:hidden">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <p className="laptop-title absolute top-[18%] text-2xl font-bold text-heading">
          Open my toolbox<span className="text-accent">.</span>
        </p>

        <div className="laptop relative aspect-[16/10] w-[min(78vw,480px)]">
          {/* screen */}
          <div className="laptop-lid absolute inset-0 rounded-t-2xl border-[6px] border-[#333333] bg-bg">
            <div className="laptop-code flex h-full flex-col items-center justify-center font-mono text-accent">
              <span className="text-4xl font-extrabold">AH</span>
              <span className="mt-2 text-sm">&gt; run skills.exe_</span>
            </div>
          </div>

          {/* keyboard wala hissa */}
          <div className="laptop-base absolute -left-[8%] top-full h-4 w-[116%] rounded-b-2xl border-t-2 border-accent bg-[#2A2A2A]">
            <div className="mx-auto h-1.5 w-20 rounded-b-md bg-bg" />
          </div>
        </div>
      </div>
    </div>
  )
}