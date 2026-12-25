import Section from './Section'
import { about } from '../data/content'

export default function About() {
  return (
    <Section id="about" title="About me">
      <p className="max-w-2xl text-lg leading-relaxed">{about}</p>
    </Section>
  )
}