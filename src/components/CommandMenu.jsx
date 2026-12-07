import { useEffect, useRef, useState } from 'react'
import { person } from '../content.js'
import { sections } from '../lib/sections.js'
import '../styles/command-menu.css'

export default function CommandMenu({ open, onClose, onToggleTheme, onCallTrain }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (open && !dialog.current.open) {
      setQuery('')
      setIndex(0)
      dialog.current.showModal()
    } else if (!open) {
      dialog.current.close()
    }
  }, [open])

  const commands = [
    ...sections.map((section) => ({
      label: `Go to ${section.label}`,
      run: () => document.getElementById(section.id)?.scrollIntoView(),
    })),
    { label: 'Switch day or night theme', run: onToggleTheme },
    { label: 'Email me', run: () => { location.href = `mailto:${person.email}` } },
    { label: 'Call a train', run: onCallTrain },
  ]
  const search = query.trim().toLowerCase()
  const matches = commands.filter((command) => command.label.toLowerCase().includes(search))

  const run = (command) => {
    if (!command) return
    dialog.current.close()
    command.run()
  }

  const onKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      run(matches[index])
    } else if (matches.length && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault()
      const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length
      setIndex(next)
      document.getElementById(`command-${next}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
  }

  return (
    <dialog
      ref={dialog}
      className="command"
      aria-label="Quick menu"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="command-box">
        <input
          value={query}
          placeholder="Where to?"
          role="combobox"
          aria-label="Search commands"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={matches[index] ? `command-${index}` : undefined}
          onKeyDown={onKeyDown}
          onChange={(event) => {
            setQuery(event.target.value)
            setIndex(0)
          }}
        />
        <ul id="command-list" role="listbox" aria-label="Commands">
          {matches.map((command, i) => (
            <li
              key={command.label}
              id={`command-${i}`}
              role="option"
              aria-selected={i === index}
              onMouseMove={() => setIndex(i)}
              onClick={() => run(command)}
            >
              {command.label}
            </li>
          ))}
        </ul>
        {!matches.length && <p>No service to that stop.</p>}
      </div>
    </dialog>
  )
}
