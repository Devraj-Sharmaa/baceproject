// Fade-and-rise style for block-level reveals, staggered by delay (ms).
export const reveal = (on, delay = 0, distance = 24) => ({
  opacity: on ? 1 : 0,
  transform: on ? 'none' : `translateY(${distance}px)`,
  transition: `opacity 900ms cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 900ms cubic-bezier(.2,.7,.2,1) ${delay}ms`,
})
