export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
   <div className="reveal-3d">
  <h2 className="mb-10 text-3xl font-bold text-heading md:text-4xl">
    {title}<span className="text-accent">.</span>
  </h2>
  {children}
</div>
    </section>
  )
}