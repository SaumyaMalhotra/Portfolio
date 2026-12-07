import { useEffect, useState } from 'react'
import { addNote, isFirebaseReady, watchNotes } from '../lib/firebase.js'
import '../styles/forms.css'
import '../styles/guestbook.css'

const colours = ['yellow', 'red', 'blue', 'green']
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

const emptyText = {
  off: 'The guestbook opens soon.',
  loading: 'Fetching tags…',
  error: 'The guestbook could not load. Try refreshing the page.',
  ready: 'No tags yet. Yours can be the first.',
}

export default function Guestbook() {
  const [notes, setNotes] = useState([])
  const [load, setLoad] = useState(isFirebaseReady ? 'loading' : 'off')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [colour, setColour] = useState('yellow')
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!isFirebaseReady) {
      console.info('Guestbook is off: add your Firebase keys to .env.local (see README).')
      return
    }
    return watchNotes(
      (latest) => {
        setNotes(latest)
        setLoad('ready')
      },
      () => setLoad('error'),
    )
  }, [])

  async function submit(event) {
    event.preventDefault()
    const entry = { name: name.trim(), note: note.trim(), colour }
    if (!entry.name || !entry.note) {
      setStatus('Add your name and a note first.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      await addNote(entry)
      setNote('')
      setStatus('Your tag is on the rail. Thank you!')
    } catch {
      setStatus('That did not go through. Check your connection and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="guestbook" className="section guestbook">
      <h2>Leave a luggage tag</h2>
      <p className="section-note">Passing through? Write a note and hang it on the rail.</p>

      <form className="guestbook-form" onSubmit={submit}>
        <label className="field">
          <span>Name</span>
          <input value={name} maxLength={40} required autoComplete="name" onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="field">
          <span>Note <small>{note.length}/200</small></span>
          <input value={note} maxLength={200} required autoComplete="off" onChange={(e) => setNote(e.target.value)} />
        </label>
        <fieldset className="swatches">
          <legend>Tag colour</legend>
          {colours.map((option) => (
            <label key={option} className={`swatch is-${option}`}>
              <input
                type="radio"
                name="colour"
                value={option}
                checked={colour === option}
                onChange={() => setColour(option)}
              />
              <span className="visually-hidden">{option}</span>
            </label>
          ))}
        </fieldset>
        <button className="button" disabled={sending || !isFirebaseReady}>
          {sending ? 'Hanging…' : 'Hang tag'}
        </button>
      </form>
      <p className="form-status" role="status">{status}</p>

      <div className="tag-rail">
        {notes.length > 0 ? (
          <ul>
            {notes.map((item) => (
              <li key={item.id} className={`tag is-${item.colour}`}>
                <p className="tag-note">{item.note}</p>
                <p className="tag-from">
                  {item.name}{item.createdAt && `, ${dateFormat.format(item.createdAt)}`}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="tag is-blank">{emptyText[load]}</p>
        )}
      </div>
    </section>
  )
}
