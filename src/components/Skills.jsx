import { useState } from 'react'
import { projects, skillLines } from '../content.js'
import { useReducedMotion } from '../lib/hooks.js'
import '../styles/skills.css'

// Each line runs level on the left, joins the bundle in the middle,
// then leaves at a new height on the right.
const BOTTOM = 480
const tracks = [
  { left: 80, middle: 259, right: 210 },
  { left: 210, middle: 273, right: 80 },
  { left: 350, middle: 287, right: BOTTOM },
  { left: BOTTOM, middle: 301, right: 350 },
]

function trackPath({ left, middle, right }) {
  const join = 560 - Math.abs(left - middle)
  const leave = 640 + Math.abs(right - middle)
  return `M30 ${left}H${join}L560 ${middle}H640L${leave} ${right}H1170`
}

function placeStops(stops, track) {
  const half = Math.ceil(stops.length / 2)
  return stops.map((name, i) => {
    const onLeft = i < half
    const count = onLeft ? half : stops.length - half
    const index = onLeft ? i : i - half
    const [from, to] = onLeft ? [100, 355] : [850, 1105]
    const x = count === 1 ? (from + to) / 2 : from + ((to - from) * index) / (count - 1)
    const y = onLeft ? track.left : track.right
    // Bottom-row labels hang below so they clear the bend. Four stops on one side
    // are too close for labels in a row, so those alternate.
    const alternate = count > 3 && index % 2 === 1
    return { name, x, y, below: (y === BOTTOM) !== alternate }
  })
}

const network = skillLines.slice(0, tracks.length).map((line, i) => ({
  ...line,
  path: trackPath(tracks[i]),
  start: tracks[i].left,
  placed: placeStops(line.stops, tracks[i]),
}))

function describe(picked) {
  if (picked?.project) return `${picked.project.title} runs on ${picked.project.stack.join(', ')}.`
  if (picked?.skill) {
    const used = projects.filter((project) => project.stack.includes(picked.skill))
    return used.length
      ? `${picked.skill}: used in ${used.map((project) => project.title).join(', ')}.`
      : `${picked.skill}: in my toolkit, but not in a project listed here yet.`
  }
  return 'Pick a stop to see where I used it, or a project to see its route.'
}

export default function Skills() {
  const reduced = useReducedMotion()
  const [picked, setPicked] = useState(null) // null, { skill } or { project }

  const pickSkill = (skill) => setPicked(picked?.skill === skill ? null : { skill })
  const pickProject = (project) => setPicked(picked?.project === project ? null : { project })

  const stopClass = (name) => {
    if (!picked) return 'stop'
    const lit = picked.project ? picked.project.stack.includes(name) : picked.skill === name
    return lit ? 'stop is-lit' : 'stop is-dim'
  }

  return (
    <section id="skills" className="section skills">
      <h2>Skills, mapped</h2>

      <div className="skills-routes" role="group" aria-label="Show the route for a project">
        {projects.map((project) => (
          <button
            key={project.id}
            className="chip"
            aria-pressed={picked?.project === project}
            onClick={() => pickProject(project)}
          >
            {project.title}
          </button>
        ))}
      </div>
      <p className="skills-message" aria-live="polite">{describe(picked)}</p>

      <svg className="skills-map" viewBox="0 0 1200 540" role="group" aria-label="Skill map">
        {network.map((line) => (
          <path key={line.name} className={`track is-${line.colour}`} d={line.path} />
        ))}
        {!reduced && network.map((line, i) => (
          <circle key={line.name} className="track-train" r="5">
            <animateMotion dur={`${16 + i * 3}s`} repeatCount="indefinite" path={line.path} />
          </circle>
        ))}
        <rect className="hub" x="584" y="244" width="32" height="72" rx="16" />
        <text className="hub-label" x="600" y="226">Shipped</text>
        {network.map((line) => (
          <g key={line.name}>
            <text className="track-name" x="24" y={line.start + (line.start === BOTTOM ? -24 : 40)}>{line.name}</text>
            {line.placed.map((stop) => (
              <g
                key={stop.name}
                className={stopClass(stop.name)}
                role="button"
                tabIndex={0}
                aria-pressed={picked?.skill === stop.name}
                aria-label={stop.name}
                transform={`translate(${stop.x} ${stop.y})`}
                onClick={() => pickSkill(stop.name)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    pickSkill(stop.name)
                  }
                }}
              >
                <rect className="stop-hit" x="-60" y={stop.below ? -18 : -46} width="120" height="64" rx="8" />
                <circle className="stop-dot" r="10" />
                <text className="stop-label" y={stop.below ? 36 : -23}>{stop.name}</text>
              </g>
            ))}
          </g>
        ))}
      </svg>

      {/* Phones get the same lines as vertical strips */}
      <div className="skills-list">
        {network.map((line) => (
          <div key={line.name} className={`skills-column is-${line.colour}`}>
            <h3>{line.name}</h3>
            <ul>
              {line.stops.map((name) => (
                <li key={name}>
                  <button
                    className={stopClass(name)}
                    aria-pressed={picked?.skill === name}
                    onClick={() => pickSkill(name)}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
