import { useState } from 'react'
import { contactReasons, person } from '../content.js'
import { isFirebaseReady, sendMessage } from '../lib/firebase.js'
import '../styles/forms.css'
import '../styles/contact.css'

const blank = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(blank)
  const [reason, setReason] = useState(contactReasons[0])
  const [state, setState] = useState('idle') // idle | empty | sending | sent | error
  const [copied, setCopied] = useState(false)
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  async function submit(event) {
    event.preventDefault()
    const entry = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      reason,
    }
    if (!entry.name || !entry.message) {
      setState('empty')
      return
    }
    if (!isFirebaseReady) {
      // No backend connected: hand the message to the visitor's own mail app.
      const subject = encodeURIComponent(`${reason}, from ${entry.name}`)
      location.href = `mailto:${person.email}?subject=${subject}&body=${encodeURIComponent(entry.message)}`
      return
    }
    setState('sending')
    try {
      await sendMessage(entry)
      setForm(blank)
      setState('sent')
    } catch {
      setState('error')
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      location.href = `mailto:${person.email}`
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="section">
        <h2>Book a conversation</h2>
        <form className={state === 'sent' ? 'ticket is-sent' : 'ticket'} onSubmit={submit}>
          <div className="ticket-main">
            <div className="ticket-pair">
              <label className="field">
                <span>From</span>
                <input value={form.name} onChange={set('name')} maxLength={80} required autoComplete="name" />
              </label>
              <label className="field">
                <span>Reply to</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  maxLength={120}
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  pattern=".+@.+\..+"
                  title="An email address like name@example.com"
                />
              </label>
            </div>
            <fieldset className="reasons">
              <legend>About</legend>
              {contactReasons.map((option) => (
                <label key={option} className="chip">
                  <input type="radio" name="reason" checked={reason === option} onChange={() => setReason(option)} />
                  {option}
                </label>
              ))}
            </fieldset>
            <label className="field">
              <span>Message</span>
              <textarea value={form.message} onChange={set('message')} rows={4} maxLength={2000} required />
            </label>
          </div>
          <div className="ticket-stub">
            <p className="ticket-route">
              <span>{form.name.trim() || 'You'}</span>
              <span>{person.firstName} {person.lastName}</span>
            </p>
            <div className="ticket-send">
              <p className="form-status" role="status">
                {state === 'empty' && 'Add your name and a message first.'}
                {state === 'sent' && 'Sent. I will write back to the address you gave.'}
                {state === 'error' && 'That did not send. Try again, or email me directly.'}
              </p>
              <button className="button" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </div>
        </form>

        <div className="contact-direct">
          <a className="contact-email" href={`mailto:${person.email}`}>{person.email}</a>
          <button className="chip" onClick={copyEmail}>{copied ? 'Copied' : 'Copy email'}</button>
          {person.links.map((link) => (
            <a key={link.label} className="chip" href={link.url} target="_blank" rel="noreferrer">{link.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
