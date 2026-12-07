import { stamps } from '../content.js'
import '../styles/stamps.css'

export default function Stamps() {
  return (
    <section id="stamps" className="section">
      <h2>Stamps collected</h2>
      <p className="section-note">Certificates, hackathons and events. Open a certificate to see the original.</p>
      <ul className="passport">
        {stamps.map((item) => {
          const face = (
            <>
              <span className="stamp-issuer">{item.issuer}</span>
              <span className="stamp-title">{item.title}</span>
              {item.year && <span className="stamp-year">{item.year}</span>}
            </>
          )
          return (
            <li key={item.title}>
              {item.url ? (
                <a className="stamp" href={item.url} target="_blank" rel="noreferrer">
                  {face}
                  <span className="stamp-open">View certificate</span>
                </a>
              ) : (
                <div className="stamp">{face}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
