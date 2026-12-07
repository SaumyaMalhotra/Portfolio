import { person } from '../content.js'
import '../styles/footer.css'

export default function Footer({ onCallTrain }) {
  return (
    <footer className="footer">
      <div className="paving" aria-hidden="true" />
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} {person.firstName} {person.lastName}</p>
        <button className="chip" onClick={onCallTrain}>Call a train</button>
        <a href="#home">Back to the first stop</a>
      </div>
    </footer>
  )
}
