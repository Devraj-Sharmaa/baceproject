import { useEffect, useState } from 'react'

// How far (0 to 1) a "reading line" near the bottom of the viewport has travelled down the element.
export default function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const { top, height } = el.getBoundingClientRect()
      const value = (window.innerHeight * 0.88 - top) / (height || 1)
      setProgress(Math.min(1, Math.max(0, value)))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [ref])

  return progress
}
