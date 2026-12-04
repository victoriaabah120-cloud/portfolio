import { About } from './components/About'
import { Background } from './components/Background'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Development, Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { useReveal } from './hooks/useReveal'
import { useScrollZoom } from './hooks/useScrollZoom'

export default function App() {
  useReveal()
  useScrollZoom()

  return (
    <>
      <Background />
      <Nav />
      <main id="main">
        <Hero />
        <div className="shell">
          <div className="rule" aria-hidden />
        </div>
        <About />
        <div className="shell">
          <div className="rule" aria-hidden />
        </div>
        <Skills />
        <div className="shell">
          <div className="rule" aria-hidden />
        </div>
        <Projects />
        <div className="shell">
          <div className="rule" aria-hidden />
        </div>
        <Experience />
        <Development />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
