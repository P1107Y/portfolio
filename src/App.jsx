import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trajectory from './components/Trajectory'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Publications from './components/Publications'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-base text-ink">
      <Navbar />
      <main>
        <Hero />
        <Trajectory />
        <Experience />
        <Skills />
        <Projects />
        <Publications />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
