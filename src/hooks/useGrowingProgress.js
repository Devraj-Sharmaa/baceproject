import { useEffect, useRef, useState } from 'react'

// Moves towards `target` at a steady speed and never goes back, so the path always
// draws progressively (even if it is already on screen) and reveals don't replay.
export default function useGrowingProgress(target, enabled, delay = 250) {
  const [value, setValue] = useState(0)
  const current = useRef(0)
  const started = useRef(false)

  useEffect(() => {
    if (!enabled) return undefined
    const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 0.36
    let frame = 0
    let last = 0
    const tick = (now) => {
      const next = Math.min(target, current.current + (Math.max(0, now - last) / 1000) * speed)
      last = now
      if (next > current.current) {
        current.current = next
        setValue(next)
      }
      if (current.current < target) frame = requestAnimationFrame(tick)
    }
    const timer = setTimeout(
      () => {
        started.current = true
        last = performance.now()
        frame = requestAnimationFrame(tick)
      },
      started.current ? 0 : delay,
    )
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [target, enabled, delay])

  return value
}
