import { useState } from 'react'
import { person } from '../content.js'
import { sections, sectionIds } from '../lib/sections.js'
import { useActiveSection } from '../lib/hooks.js'
import '../styles/nav.css'

const moon = 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z'
const sun =
  'M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19'

export default function Nav({ theme, onToggleTheme, onOpenMenu }) {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <a className="nav-name" href="#home">{person.firstName} {person.lastName}</a>

      <button
        className="nav-current"
        aria-expanded={open}
        aria-controls="nav-line"
        onClick={() => setOpen(!open)}
      >
        <span className="nav-current-dot" aria-hidden="true" />
        {sections[active].label}
        <span className="visually-hidden">, section list</span>
      </button>

      <nav
        id="nav-line"
        className={open ? 'nav-line is-open' : 'nav-line'}
        aria-label="Sections"
        data-stop={active}
      >
        <span className="nav-train" aria-hidden="true" />
        <ol>
          {sections.map((section, i) => (
            <li key={section.id} className={i <= active ? 'nav-stop is-passed' : 'nav-stop'}>
              <a
                href={`#${section.id}`}
                aria-current={i === active ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="nav-tools">
        <button className="nav-tool nav-keys" onClick={onOpenMenu} title="Quick menu">Ctrl K</button>
        <button
          className="nav-tool"
          onClick={onToggleTheme}
          aria-label={theme === 'day' ? 'Switch to night theme' : 'Switch to day theme'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={theme === 'day' ? moon : sun} /></svg>
        </button>
      </div>
    </header>
  )
}
