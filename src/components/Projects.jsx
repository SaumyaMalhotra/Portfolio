import { useState } from 'react'
import { projects } from '../content.js'
import Poster from './Poster.jsx'
import '../styles/projects.css'

export default function Projects() {
  const [openId, setOpenId] = useState(projects[0]?.id)

  return (
    <section id="projects" className="projects">
      <div className="section">
        <h2>Departures</h2>
        <p className="section-note">Things I have built or worked on. Pick one to see where it goes.</p>
        <ul className="departures">
          {projects.map((project, i) => {
            const open = project.id === openId
            return (
              <li key={project.id} className={open ? 'departure is-open' : 'departure'}>
                <h3>
                  <button
                    className="departure-row"
                    aria-expanded={open}
                    aria-controls={`project-${project.id}`}
                    onClick={() => setOpenId(open ? null : project.id)}
                  >
                    <span className="departure-year">{project.year}</span>
                    <span className="departure-title">{project.title}</span>
                    <span className={`departure-status is-${project.status.toLowerCase()}`}>{project.status}</span>
                    <span className="departure-platform" aria-hidden="true">{i + 1}</span>
                  </button>
                </h3>
                <div className="departure-fold" id={`project-${project.id}`} inert={!open}>
                  <div className="departure-clip">
                    <ProjectDetail project={project} />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function ProjectDetail({ project }) {
  return (
    <div className="departure-detail">
      <Poster project={project} />
      <div className="departure-text">
        <p className="departure-summary">{project.summary}</p>
        <p>{project.detail}</p>
        <p className="departure-stack">Via {project.stack.join(', ')}</p>
        {(project.live || project.code) && (
          <div className="button-row">
            {project.live && (
              <a className="button" href={project.live} target="_blank" rel="noreferrer">Visit site</a>
            )}
            {project.code && (
              <a className="button is-quiet" href={project.code} target="_blank" rel="noreferrer">View code</a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
