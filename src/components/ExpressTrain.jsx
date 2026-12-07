import { useState } from 'react'
import Train from './Train.jsx'
import '../styles/train.css'

// Runs once across the bottom of the screen, then removes itself.
export default function ExpressTrain() {
  const [gone, setGone] = useState(false)
  if (gone) return null
  return (
    <div className="express" onAnimationEnd={() => setGone(true)}>
      <Train />
    </div>
  )
}
