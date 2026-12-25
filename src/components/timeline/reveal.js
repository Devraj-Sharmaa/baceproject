// Fade-and-rise style for block-level reveals, staggered by delay (ms).
export const reveal = (on, delay = 0, distance = 24) => ({
  opacity: on ? 1 : 0,
  transform: on ? 'none' : `translateY(${distance}px)`,
  transition: `opacity 700ms cubic-bezier(.22,1,.36,1) ${delay}ms, transform 700ms cubic-bezier(.22,1,.36,1) ${delay}ms`,
})
