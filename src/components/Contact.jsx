import Section from './Section'
import { contact } from '../data/content'

export default function Contact() {
  return (
    <Section id="contact" title="Let's work together">
      <p className="mb-6 text-lg">Have a job, internship or project? Send me an email.</p>
      <div className="flex flex-wrap items-center gap-5">
        <a href={`mailto:${contact.email}`} className="rounded-full bg-accent px-6 py-3 font-semibold text-bg">
          Email me
        </a>
        <a href={contact.github} className="hover:text-accent">GitHub ↗</a>
        <a href={contact.linkedin} className="hover:text-accent">LinkedIn ↗</a>
      </div>
    </Section>
  )
}