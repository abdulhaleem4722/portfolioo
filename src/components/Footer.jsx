import { contact } from '../data/content'
import { site } from '../data/site'

const wave = 'M0 30 q90 -24 180 0' + ' t180 0'.repeat(15) + ' V100 H0 Z'

const stars = ['left-[8%] top-6', 'left-[22%] top-24', 'left-[72%] top-10', 'left-[91%] top-28']

function Wave({ className, ...props }) {
  return (
    <svg viewBox="0 0 2880 100" preserveAspectRatio="none" className={`absolute bottom-0 left-0 w-[200%] min-w-[1440px] ${className}`}>
      <path d={wave} {...props} />
    </svg>
  )
}

export default function Footer() {
  const links = [
    ['GitHub', contact.github],
    ['LinkedIn', contact.linkedin],
    ['Email', `mailto:${contact.email}`],
  ]

  return (
    <footer className="relative overflow-hidden pt-14 text-center">
      {stars.map((pos) => (
        <span key={pos} className={`river-glint absolute h-0.5 w-0.5 rounded-full bg-white ${pos}`} />
      ))}

      <h2 className="px-4 text-2xl font-bold text-heading md:text-3xl">
        Let the journey continue<span className="text-accent">.</span>
      </h2>
      <p className="mt-2 text-sm">Thanks for sailing through my work.</p>

      <div className="relative mt-4 h-44" aria-hidden="true">
        <span className="absolute top-2 right-[14%] h-11 w-11 rounded-full bg-text" />

        <Wave className="river-back h-36" fill="#171717" />

        <div className="river-boat absolute bottom-[84px]">
          <svg viewBox="0 0 44 44" className="river-bob w-11">
            <path d="M0 30H44L34 43H10Z" fill="#FFFFFF" />
            <path d="M22 2V28H4Z" fill="#B6FF4A" />
            <path d="M25 10V28H38Z" fill="#D1D5DB" />
          </svg>
        </div>

        <Wave className="river-mid h-28" fill="#B6FF4A" fillOpacity="0.14" />
        <Wave className="river-front h-20" fill="#111a08" stroke="#B6FF4A" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />

        <div className="river-glint absolute right-[14%] bottom-4 flex w-11 flex-col items-center gap-2">
          <span className="h-0.5 w-11 rounded bg-text" />
          <span className="h-0.5 w-7 rounded bg-text" />
          <span className="h-0.5 w-4 rounded bg-text" />
        </div>
      </div>

      <div className="bg-[#111a08] px-6 pt-4 pb-24 text-sm">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 border-t border-white/15 pt-4 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex gap-5">
            {links.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer" className="hover:text-accent">{label}</a>
            ))}
          </div>
          <a href="#home" className="text-accent hover:underline">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}