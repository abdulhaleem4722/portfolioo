export default function Section({ id, title, children }) {
  return (
    <section id={id} className="relative z-10 mx-auto max-w-6xl px-4 py-12 md:px-6">
   <div className="reveal-3d">
  <h2 className="mb-10 text-3xl font-bold text-heading md:text-4xl">
    {title}<span className="text-accent">.</span>
  </h2>
  {children}
</div>
    </section>
  )
}