import { useEffect, useState } from 'react'
import { person } from '../content.js'

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: person.timeZone,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

export default function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const time = format.format(now)
  const [h, m, s] = time.split(':').map(Number)

  return (
    <figure className="clock">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="clock-face" cx="50" cy="50" r="47" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            className="clock-tick"
            d={i % 3 ? 'M50 9v5' : 'M50 9v10'}
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
        <path className="clock-hour" d="M50 56V27" transform={`rotate(${(h % 12) * 30 + m / 2} 50 50)`} />
        <path className="clock-minute" d="M50 58V15" transform={`rotate(${m * 6} 50 50)`} />
        <path className="clock-second" d="M50 60V18" transform={`rotate(${s * 6} 50 50)`} />
        <circle className="clock-pin" cx="50" cy="50" r="3" />
      </svg>
      <figcaption>{time.slice(0, 5)} in {person.city}</figcaption>
    </figure>
  )
}
