import { useRef } from 'react'
import { motion, MotionConfig, useInView } from 'framer-motion'
import { FiChevronRight } from 'react-icons/fi'

/* ---------- data ---------- */

const columns = [
  {
    title: ['Study', 'the Gita'],
    lines: ['Start with Discover Yourself, a first course', 'on the body, mind and soul.'],
    link: 'See the courses',
  },
  {
    title: ['Stay at', 'the Hostel'],
    lines: ['Subsidised boarding for unmarried boys', 'who study or work in Delhi-NCR.'],
    link: 'See the hostel',
  },
  {
    title: ['Bring BACE to', 'Your College'],
    lines: ['Sessions on stress, habits and the mind,', 'held on your campus.'],
    link: 'Plan a session',
  },
  {
    title: ['Come to', 'a Festival'],
    lines: ['Kirtan, cultural performances, a talk and', 'prasadam. A good first visit if you are only', 'curious.'],
    link: 'See Vaikuntha Festival',
  },
]

// Lotus rings, listed from the outside in (that is also the drawing order).
const rings = [
  { count: 24, inner: 200, outer: 400, width: 50, offset: 0, fill: '#42193a', stroke: 0.45 },
  { count: 18, inner: 140, outer: 325, width: 54, offset: 10, fill: '#4b1d3f', stroke: 0.55 },
  { count: 14, inner: 90, outer: 245, width: 52, offset: 0, fill: '#552141', stroke: 0.7 },
  { count: 12, inner: 45, outer: 168, width: 42, offset: 15, fill: '#622746', stroke: 0.9 },
].map((ring) => ({
  ...ring,
  petals: Array.from({ length: ring.count }, (_, i) => ring.offset + (i * 360) / ring.count),
}))

// A pointed petal that points upwards, from radius `inner` to radius `outer`.
const petalPath = ({ inner, outer, width }) => {
  const length = outer - inner
  return `M0 ${-inner}C${width} ${-inner - length * 0.2} ${width * 1.15} ${-outer + length * 0.4} 0 ${-outer}C${-width * 1.15} ${-outer + length * 0.4} ${-width} ${-inner - length * 0.2} 0 ${-inner}Z`
}

/* ---------- timeline (seconds) ---------- */

const EASE = [0.2, 0.7, 0.2, 1]
const BLOOM_START = 0.8 // after the heading
const RING_GAP = 0.45 // between one ring and the next
const PETAL_TIME = 1
const CENTRE_AT = BLOOM_START + rings.length * RING_GAP + 0.4 // golden centre, last
const COLUMNS_AT = CENTRE_AT + 0.7
const LINE_AT = COLUMNS_AT + columns.length * 0.15 + 0.6
const FOOTER_AT = LINE_AT + 1

/* ---------- flower ---------- */

function Lotus({ play }) {
  return (
    <svg viewBox="-400 -400 800 800" className="h-full w-full overflow-visible" aria-hidden="true">
      {rings.map((ring, ringIndex) => {
        // innermost ring opens first, like a bud
        const ringDelay = BLOOM_START + (rings.length - 1 - ringIndex) * RING_GAP
        return (
          <motion.g
            key={ring.count}
            initial={{ rotate: -24 }}
            animate={{ rotate: play ? 0 : -24 }}
            transition={{ delay: ringDelay, duration: PETAL_TIME + 0.6, ease: EASE }}
          >
            {ring.petals.map((angle, i) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <motion.path
                  d={petalPath(ring)}
                  fill={ring.fill}
                  stroke="#d39a5c"
                  strokeOpacity={ring.stroke}
                  strokeWidth="1.5"
                  // grow from the base of the petal outwards
                  style={{ originX: 0.5, originY: 1 }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={play ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ delay: ringDelay + (i / ring.count) * 0.35, duration: PETAL_TIME, ease: EASE }}
                />
              </g>
            ))}
          </motion.g>
        )
      })}
      <motion.circle
        r="67"
        fill="#f2b866"
        initial={{ scale: 0, opacity: 0 }}
        animate={play ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: CENTRE_AT, type: 'spring', stiffness: 220, damping: 16 }}
      />
    </svg>
  )
}

/* ---------- section ---------- */

const reveal = (play, delay, y) => ({
  initial: { opacity: 0, y },
  animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y },
  transition: { delay, duration: 0.8, ease: EASE },
})

function Begin() {
  const ref = useRef(null)
  const play = useInView(ref, { once: true, amount: 0.3 })

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} className="overflow-hidden bg-plum text-[#fdf2e2]">
        {/* desktop sizes are in cqw, taken from the design, so proportions hold at any width */}
        <div className="relative mx-auto max-w-[1440px] [container-type:inline-size]">
          {/* lotus: centre sits at 87.3% across and 13.8cqw down on desktop */}
          <div className="pointer-events-none absolute -top-24 -right-32 h-80 w-80 opacity-60 sm:-top-28 sm:h-[26rem] sm:w-[26rem] sm:opacity-100 lg:top-[-7.77cqw] lg:right-[-8.87cqw] lg:h-[43.14cqw] lg:w-[43.14cqw]">
            <Lotus play={play} />
          </div>

          <div className="relative px-6 pt-20 pb-6 sm:px-10 lg:pt-[5.04cqw] lg:pr-[5cqw] lg:pb-[1.6cqw] lg:pl-[7.6cqw]">
            <motion.h2
              {...reveal(play, 0, 40)}
              className="font-hand text-[clamp(36px,9vw,72px)] leading-[1.15] lg:text-[6.95cqw] lg:leading-[7.82cqw]"
            >
              <span className="lg:block">Where Would You </span>
              <span className="lg:block">Like to Begin?</span>
            </motion.h2>

            <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-[19.66cqw] lg:grid-cols-4 lg:gap-0">
              {columns.map((column, i) => (
                <motion.li key={column.link} {...reveal(play, COLUMNS_AT + i * 0.15, 50)}>
                  <h3 className="font-hand text-2xl leading-snug lg:text-[2.1cqw] lg:leading-[2.7cqw]">
                    <span className="block">{column.title[0]}</span>
                    <span className="block">{column.title[1]}</span>
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#fdf2e2]/80 lg:mt-[1.02cqw] lg:min-h-[4.94cqw] lg:max-w-none lg:text-[1.05cqw] lg:leading-[1.645cqw]">
                    {column.lines.map((line) => (
                      <span key={line} className="lg:block">{line} </span>
                    ))}
                  </p>
                  <a href="#" className="group mt-4 inline-flex items-center gap-3 text-sm font-semibold lg:mt-[0.94cqw] lg:gap-[0.8cqw] lg:text-[1.05cqw] lg:leading-[1.645cqw]">
                    <span className="underline underline-offset-4">{column.link}</span>
                    <FiChevronRight className="text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="mt-10 h-px bg-[#a8704a] lg:mt-[2.16cqw]"
              style={{ transformOrigin: 'left' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: play ? 1 : 0 }}
              transition={{ delay: LINE_AT, duration: 1, ease: 'easeInOut' }}
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: play ? 1 : 0 }}
              transition={{ delay: FOOTER_AT, duration: 0.8 }}
              className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#fdf2e2]/80 lg:mt-[0.86cqw] lg:text-[1.05cqw] lg:leading-[1.645cqw]"
            >
              <p>17 centres across Delhi-NCR</p>
              <a href="tel:+919266877256" className="hover:text-gold">Call +91 92668 77256</a>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}

export default Begin
