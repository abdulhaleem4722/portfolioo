import MoonDive from './components/MoonDive'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'

export default function App() {
  return (
    <div className="bg-bg text-text">
    <MoonDive />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <Footer />
      <BottomNav />
    </div>
  )
}