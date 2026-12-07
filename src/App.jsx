import { useCallback, useEffect, useState } from 'react'
import { useTheme } from './lib/hooks.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Journey from './components/Journey.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Stamps from './components/Stamps.jsx'
import Guestbook from './components/Guestbook.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CommandMenu from './components/CommandMenu.jsx'
import ExpressTrain from './components/ExpressTrain.jsx'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [trainRun, setTrainRun] = useState(0)
  const callTrain = useCallback(() => setTrainRun((run) => run + 1), [])

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMenuOpen((open) => !open)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Nav theme={theme} onToggleTheme={toggleTheme} onOpenMenu={() => setMenuOpen(true)} />
      <main>
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Stamps />
        <Guestbook />
        <Contact />
      </main>
      <Footer onCallTrain={callTrain} />
      <CommandMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onToggleTheme={toggleTheme}
        onCallTrain={callTrain}
      />
      {trainRun > 0 && <ExpressTrain key={trainRun} />}
    </>
  )
}
