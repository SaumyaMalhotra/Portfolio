import { useEffect, useState } from 'react'
import { board, person } from '../content.js'
import { useMedia, useReducedMotion } from '../lib/hooks.js'
import Clock from './Clock.jsx'
import FlapBoard from './FlapBoard.jsx'
import Train from './Train.jsx'
import '../styles/train.css'
import '../styles/hero.css'

export default function Hero() {
  const small = useMedia('(max-width: 720px)')
  const reduced = useReducedMotion()
  const [role, setRole] = useState(0)
  const [typed, setTyped] = useState('')

  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => {
      if (!document.hidden) setRole((r) => (r + 1) % board.roles.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [reduced])

  const fullName = `${person.firstName} ${person.lastName}`
  const lines = [fullName, board.roles[role], typed.trim() || board.message]

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <h1 className="visually-hidden">{fullName}, {board.roles[0]}</h1>
        <div className="board">
          <FlapBoard lines={lines} columns={small ? 10 : 18} rowsPerLine={small ? 2 : 1} />
          <label className="board-type">
            <span>Write on the board</span>
            <input
              value={typed}
              maxLength={18}
              placeholder="Type a message"
              autoComplete="off"
              spellCheck="false"
              onChange={(event) => setTyped(event.target.value)}
            />
          </label>
        </div>

        <div className="hero-foot">
          <div>
            <p className="hero-intro">{person.intro}</p>
            <div className="button-row">
              <a className="button" href="#projects">See projects</a>
              {person.resume ? (
                <a className="button is-quiet" href={person.resume} target="_blank" rel="noreferrer">Read résumé</a>
              ) : (
                <a className="button is-quiet" href="#contact">Get in touch</a>
              )}
            </div>
          </div>
          <Clock />
        </div>
      </div>

      <div className="hero-track">
        <div className="hero-train"><Train /></div>
      </div>
      <div className="paving" aria-hidden="true" />
    </section>
  )
}
