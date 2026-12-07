import { journey } from '../content.js'
import '../styles/journey.css'

export default function Journey() {
  return (
    <section id="journey" className="section journey">
      <div className="section-head">
        <h2>The journey so far</h2>
        <ul className="journey-key">
          <li className="is-work">Work</li>
          <li className="is-study">Study</li>
        </ul>
      </div>
      <div className="journey-map">
        <span className="rail is-work" aria-hidden="true" />
        <span className="rail is-study" aria-hidden="true" />
        <ol>
          {journey.map((stop) => (
            <li key={stop.title + stop.when} className={`journey-stop is-${stop.line}`}>
              <p className="journey-when">{stop.when}</p>
              <div>
                <h3>{stop.title}</h3>
                <p className="journey-place">{stop.place}</p>
                <p>{stop.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
