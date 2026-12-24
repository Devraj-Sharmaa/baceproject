// Small framer-motion helpers shared by the animated sections.
export const EASE = [0.2, 0.7, 0.2, 1]

// An invisible group that decides when its children start and how far apart they are.
export const phase = (delayChildren = 0, staggerChildren = 0) => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})

export const rise = (y = 24, duration = 0.7) => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration, ease: EASE } },
})
