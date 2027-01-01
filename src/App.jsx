import MoonDive from './components/MoonDive'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'
import LaptopScene from './components/LaptopScene'
import LaunchScene from './components/LaunchScene'
import { Analytics } from '@vercel/analytics/react'

export default function App() {
  return (
    <div className="bg-bg text-text">
      <MoonDive />
      <LaptopScene />
      <Skills />
      <LaunchScene />
      <Projects />
      <Services />
      <Contact />
      <Footer />
      <BottomNav />
            <Analytics />
    </div>
  )
}