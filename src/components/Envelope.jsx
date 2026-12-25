import { site } from '../data/site'

export default function Envelope({ children }) {
  return (
    <>
      <div className="env env-drop z-0 bg-[#5F8A24]" />
      <div className="env env-drop z-[1]">
        <div className="flap-open h-[60%] bg-[#7FB52F]" />
      </div>

      <div className="letter relative z-10 mb-16 w-full max-w-2xl">{children}</div>

      <div className="env env-drop z-20">
        <div className="absolute inset-0 bg-accent [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-[#9BDD38] [clip-path:polygon(0_100%,50%_45%,100%_100%)]" />
        <div className="absolute bottom-[6%] left-[5%] text-[10px] font-bold leading-tight text-bg md:text-sm">
          <p>From: {site.name}</p>
          <p>To: You</p>
        </div>
      </div>

     <div className="env env-drop z-30">
  <div className="flap-closed h-[60%] [filter:drop-shadow(0_5px_4px_rgba(0,0,0,0.3))]">
    <div className="h-full bg-[#A8EE42] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
  </div>

  <div className="stamp absolute inset-0">
    {/* muhar */}
    <svg viewBox="0 0 100 50" className="absolute left-[4%] top-[6%] w-[26%]" aria-hidden="true">
      <g fill="none" stroke="#171717" strokeWidth="1.2" opacity="0.7">
        <circle cx="25" cy="25" r="23" />
        <circle cx="25" cy="25" r="19" />
        <path d="M52 17q8-5 16 0t16 0t14 0M52 25q8-5 16 0t16 0t14 0M52 33q8-5 16 0t16 0t14 0" />
      </g>
      <g textAnchor="middle" fontWeight="700" fill="#171717">
        <text x="25" y="24" fontSize="6">PAKISTAN</text>
        <text x="25" y="33" fontSize="7">2026</text>
      </g>
    </svg>

    {/* stamp */}
    <svg viewBox="0 0 62 74" className="absolute right-[4%] top-[6%] w-[15%] rotate-6 drop-shadow-md" aria-hidden="true">
      <rect x="2" y="2" width="58" height="70" fill="#FFFFFF" />
      <rect x="2" y="2" width="58" height="70" fill="none" stroke="#B6FF4A" strokeWidth="4" strokeDasharray="0.1 6.4" strokeLinecap="round" />
      <rect x="7" y="7" width="48" height="60" fill="#090909" />
      <circle cx="37" cy="26" r="13" fill="#D1D5DB" />
      <circle cx="33" cy="22" r="3.5" fill="#AEB4BD" />
      <circle cx="42" cy="31" r="2.5" fill="#AEB4BD" />
      <circle cx="15" cy="16" r="1" fill="#FFFFFF" />
      <circle cx="19" cy="41" r="1" fill="#FFFFFF" />
      <text x="31" y="59" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B6FF4A">&lt;/&gt;</text>
    </svg>

    {/* wax seal */}
    <div className="absolute left-1/2 top-[60%] flex aspect-square w-[14%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#262626] bg-bg text-xs font-extrabold text-accent shadow-lg md:text-base">
      AH
    </div>
  </div>
</div>
    </>
  )
}