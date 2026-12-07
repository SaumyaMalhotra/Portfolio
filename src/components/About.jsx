import { about } from '../content.js'
import '../styles/about.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <h2>About me</h2>
      <div className="about-grid">
        <div className="about-text">
          <p className="about-lead">{about.lead}</p>
          {about.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <dl className="about-sign">
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
