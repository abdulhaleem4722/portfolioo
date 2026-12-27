import { useState } from 'react'
import { contact } from '../data/content'

const ACCESS_KEY = '26d55d1a-7b94-4a44-99b2-d52840bc1ae6'

const field =
  'w-full border-b border-white/20 bg-transparent py-3 text-heading outline-none transition-colors placeholder:text-text/60 hover:border-accent focus:border-accent'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const send = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    data.append('access_key', ACCESS_KEY)
    data.append('subject', 'New message from portfolio')
    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (!json.success) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const details = [
    ['Email', contact.email, `mailto:${contact.email}`],
    ['GitHub', 'abdulhaleem4722 ↗\uFE0E', contact.github],
    ['LinkedIn', 'Abdul Haleem ↗\uFE0E', contact.linkedin],
  ]

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-5xl px-4 py-16 md:px-6">
      <div className="text-center">
        <svg viewBox="0 0 260 70" className="mx-auto w-64" aria-hidden="true">
          <path d="M10 55C90 -5 160 85 250 25" fill="none" className="stroke-accent/40" strokeDasharray="4 6" />
          <path className="plane fill-accent" d="M-9 -8L11 0L-9 8L-4 0Z" />
        </svg>
        <h2 className="text-3xl font-bold text-heading md:text-4xl">
          Let's work together<span className="text-accent">.</span>
        </h2>
        <p className="mt-2 mb-8">Have a job, internship or project? Send me a message.</p>
      </div>

      <div className="grid gap-2 rounded-3xl border border-white/10 bg-surface p-2 md:grid-cols-[2fr_3fr]">
        <div className="rounded-2xl bg-accent p-6 text-bg">
          <h3 className="text-xl font-bold">Contact details</h3>
          <p className="mb-5 text-sm">Reach me directly.</p>

          {details.map(([label, value, url]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" className="block border-t border-bg/20 py-3 break-all hover:underline">
              <span className="block text-sm font-bold">{label}</span>
              {value}
            </a>
          ))}

          <span className="mt-3 inline-block rounded-full bg-bg px-4 py-1.5 text-sm text-accent">● Open to work</span>
        </div>

        <form onSubmit={send} className="space-y-4 p-5">
          <input name="name" required aria-label="Your name" placeholder="Your name" className={field} />
          <input name="email" type="email" required aria-label="Your email" placeholder="Your email" className={field} />
          <textarea name="message" required rows="4" aria-label="Your message" placeholder="Your message" className={`${field} resize-none`} />
          <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" />

          <button disabled={status === 'sending'} className="rounded-full bg-accent px-7 py-3 font-bold text-bg transition hover:scale-105 disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Send message →'}
          </button>

          <p aria-live="polite" className="text-sm">
            {status === 'sent' && <span className="text-accent">Thank you! Your message has been sent.</span>}
            {status === 'error' && <span className="text-red-400">Message not sent. Please email me directly.</span>}
          </p>
        </form>
      </div>
    </section>
  )
}