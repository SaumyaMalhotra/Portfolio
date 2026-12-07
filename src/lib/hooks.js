import { useEffect, useState, useSyncExternalStore } from 'react'

export function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const list = matchMedia(query)
      list.addEventListener('change', notify)
      return () => list.removeEventListener('change', notify)
    },
    () => matchMedia(query).matches,
  )
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

export function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'day')
  const toggle = () => {
    const next = theme === 'day' ? 'night' : 'day'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private mode: the choice simply lasts for this visit.
    }
    setTheme(next)
  }
  return [theme, toggle]
}

// Index of the section currently being read.
export function useActiveSection(ids) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      let index = 0
      ids.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) index = i
      })
      setActive(atEnd ? ids.length - 1 : index)
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [ids])
  return active
}
