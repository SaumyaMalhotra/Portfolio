import { memo, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../lib/hooks.js'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const STEP_MS = 85
const randomLetter = () => LETTERS[Math.floor(Math.random() * LETTERS.length)]

// One split-flap cell. It riffles through a few letters, then lands on `char`.
const Flap = memo(function Flap({ char, column }) {
  const reduced = useReducedMotion()
  const [face, setFace] = useState({ now: ' ', before: ' ', turn: 0 })
  const shown = useRef(' ')

  useEffect(() => {
    if (shown.current === char) return
    const show = (next) => {
      const before = shown.current
      shown.current = next
      setFace((f) => ({ now: next, before, turn: f.turn + 1 }))
    }
    if (reduced) {
      show(char)
      return
    }
    const queue = Array.from({ length: 3 + Math.floor(Math.random() * 5) }, randomLetter)
    queue.push(char)
    let timer = setTimeout(function step() {
      show(queue.shift())
      if (queue.length) timer = setTimeout(step, STEP_MS)
    }, column * 28)
    return () => clearTimeout(timer)
  }, [char, column, reduced])

  // Drop the moving halves once they land, so the letter sits on one pixel grid.
  const settle = () => setFace((f) => ({ now: f.now, before: f.now, turn: 0 }))

  return (
    <span className="flap">
      <span className="flap-half flap-top"><i>{face.now}</i></span>
      <span className="flap-half flap-bottom"><i>{face.before}</i></span>
      {face.turn > 0 && (
        <span className="flap-turn" key={face.turn}>
          <span className="flap-half flap-top flap-falling"><i>{face.before}</i></span>
          <span className="flap-half flap-bottom flap-landing" onAnimationEnd={settle}><i>{face.now}</i></span>
        </span>
      )}
    </span>
  )
})

// Breaks text at spaces into exactly `rows` lines of `columns` letters.
function layout(text, columns, rows) {
  const lines = ['']
  for (const word of text.toUpperCase().split(' ')) {
    const current = lines[lines.length - 1]
    const joined = current ? `${current} ${word}` : word
    if (joined.length <= columns) lines[lines.length - 1] = joined
    else if (current) lines.push(word)
    else lines[lines.length - 1] = word
  }
  return Array.from({ length: rows }, (_, i) => (lines[i] ?? '').slice(0, columns).padEnd(columns))
}

// Purely visual: the hero gives the same text to screen readers.
export default function FlapBoard({ lines, columns, rowsPerLine }) {
  return (
    <div className="board-rows" aria-hidden="true">
      {lines.map((line, i) => (
        <div className={i === 0 ? 'board-line is-name' : 'board-line'} key={i}>
          {layout(line, columns, rowsPerLine).map((row, r) => (
            <div className="board-row" key={r}>
              {[...row].map((char, c) => <Flap key={c} char={char} column={c} />)}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
