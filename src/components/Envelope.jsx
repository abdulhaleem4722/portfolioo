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
      </div>

      <div className="env env-drop z-30">
        <div className="flap-closed h-[60%] bg-[#A8EE42] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      </div>
    </>
  )
}