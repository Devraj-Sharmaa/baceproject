import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import narendra from '../../assets/stories/narendra.png'
import Design from './Design.jsx'
import { EASE, phase, rise } from './motion.js'

/* ---------- data ---------- */

// Only Ashish's comment is in the design. Replace the PLACEHOLDER entries with real
// comments (and photos) before publishing.
const PLACEHOLDER = 'This person’s comment has not been added yet.'
const testimonials = [
  {
    name: 'Ashish Agnihotri',
    role: 'Senior Data Science Manager, PayPal India',
    quote: '“BACE offers a vibrant, pure atmosphere and food, ideal for those seeking an elevating environment. From college to marriage, I received love, care, and guidance to excel in life while embracing Vedic lifestyle.”',
  },
  { name: 'Dr. Rama Chandra Prasad', role: 'Associate Professor', quote: PLACEHOLDER },
  { name: 'Name to be added', role: 'Role to be added', quote: PLACEHOLDER },
  { name: 'Name to be added', role: 'Role to be added', quote: PLACEHOLDER },
  { name: 'Narendra Kumar Sahu', role: 'Technical Expert (4G-5G)', quote: PLACEHOLDER, photo: narendra },
]
const AUTO_ADVANCE_MS = 6000

/* ---------- sequence (seconds) ---------- */

const TOWER_GAP = 0.09
const CARD_AT = 0.55
const CONTENT_AT = 0.75
const LAMP_COUNT = 13
const LAMP_GAP = 0.09
const LAMP_TRAVEL = 0.4

/* ---------- towers ---------- */

const PEACH = '#f4c494'
const OCHRE = '#dd9a52'
const TERRACOTTA = '#b4541b'

// x, half width, then the heights of the flag tip, the top of the dome and the collar ledge.
// Listed left to right, which is also the order they rise in.
const towers = [
  { x: 64, half: 82, flag: 75, dome: 215, collar: 430, color: TERRACOTTA },
  { x: 372, half: 138, flag: 80, dome: 165, collar: 318, color: OCHRE },
  { x: 925, half: 215, flag: 12, dome: 92, collar: 312, color: PEACH },
  { x: 1478, half: 138, flag: 80, dome: 165, collar: 318, color: OCHRE },
  { x: 1787, half: 82, flag: 75, dome: 215, collar: 430, color: TERRACOTTA },
]
// The wide centre tower is painted first so its neighbours stand in front of it.
const paintOrder = [2, 1, 3, 0, 4]

// A broad temple: plinth, straight walls, a collar ledge, an onion dome, then finial and flag.
function Tower({ x, half, flag, dome, collar, color, order }) {
  const height = collar - dome
  const shoulder = half * 0.9
  const delay = order * TOWER_GAP
  return (
    <motion.g
      fill={color}
      variants={{ hidden: { y: 1300 }, show: { y: 0, transition: { delay, duration: 0.55, ease: EASE } } }}
    >
      <path d={`M${x} ${flag}V${dome}`} stroke="#8b3b0f" strokeWidth="6" />
      <motion.path
        d={`M${x + 3} ${flag}l62 26l-62 26Z`}
        fill="#d94f45"
        style={{ originX: 0, originY: 0.5 }}
        variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { delay: delay + 0.45, type: 'spring', stiffness: 400, damping: 20 } } }}
      />
      <circle cx={x} cy={dome - 22} r="13" />
      <ellipse cx={x} cy={dome + 2} rx={half * 0.26} ry="15" />
      <path
        d={`M${x - shoulder} ${collar}C${x - half * 1.12} ${collar - height * 0.55} ${x - half * 0.3} ${dome + height * 0.22} ${x} ${dome}C${x + half * 0.3} ${dome + height * 0.22} ${x + half * 1.12} ${collar - height * 0.55} ${x + shoulder} ${collar}Z`}
      />
      <rect x={x - half - 16} y={collar} width={(half + 16) * 2} height="28" rx="8" />
      <rect x={x - half * 0.84} y={collar + 28} width={half * 1.68} height="22" />
      <rect x={x - half} y={collar + 50} width={half * 2} height={1300 - collar - 50} />
      <rect x={x - half - 20} y="1215" width={(half + 20) * 2} height="85" />
    </motion.g>
  )
}

// Wide screens crop to fill; narrow ones shrink so that all five stay visible above the card.
function Temples() {
  const wide = useMediaQuery('(min-width: 1024px)')
  return (
    <svg viewBox="0 0 1851 1295" preserveAspectRatio={wide ? 'xMidYMin slice' : 'xMidYMin meet'} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      {paintOrder.map((i) => (
        <Tower key={towers[i].x} {...towers[i]} order={i} />
      ))}
    </svg>
  )
}

/* ---------- lamps ---------- */

// Lamps slide in from the left one at a time, already lit, and stay where they land.
function Diyas() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  // Phones only have room for four.
  const phone = useMediaQuery('(max-width: 639px)')
  const count = phone ? 4 : LAMP_COUNT

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className="flex h-155 items-center justify-between overflow-hidden bg-plum px-24"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const delay = i * LAMP_GAP
        return (
          <motion.svg
            key={i}
            viewBox="-60 -70 120 130"
            className="h-130 w-106 shrink-0"
            variants={{
              hidden: { opacity: 0, x: -200 },
              show: { opacity: 1, x: 0, transition: { delay, duration: LAMP_TRAVEL, ease: EASE } },
            }}
          >
            <defs>
              <radialGradient id={`glow-${i}`}>
                <stop offset="0%" stopColor="#f7b955" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f7b955" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cy="-4" r="58" fill={`url(#glow-${i})`} />
            {/* a gentle flicker that never stops */}
            <motion.g
              style={{ originX: 0.5, originY: 1 }}
              animate={{ scaleY: [1.15, 1.24, 1.09, 1.19, 1.15], scaleX: 1.15, opacity: [1, 0.9, 1, 0.93, 1] }}
              transition={{ duration: 1.5 + (i % 4) * 0.2, repeat: Infinity }}
            >
              <path d="M0 -20C11 -6 12 4 0 10C-12 4 -11 -6 0 -20Z" fill="#ffc261" />
              <path d="M0 -6C4 0 4 5 0 7C-4 5 -4 0 0 -6Z" fill="#fff" />
            </motion.g>
            <path d="M-31 17H31V20C27 33 15 39 0 39S-27 33 -31 20Z" fill="#e08f3d" />
            <path d="M-31 17H31" stroke="#ffd58c" strokeWidth="3" />
          </motion.svg>
        )
      })}
    </motion.div>
  )
}

/* ---------- carousel pieces ---------- */

const arch = 'M1 380V128C1 105 18 93 40 90C40 66 58 48 90 47C100 27 135 15 163 1C191 15 226 27 236 47C268 48 286 66 286 90C308 93 325 105 325 128V380Z'
const arrow = 'grid h-56 w-56 cursor-pointer place-items-center rounded-full bg-plum fs-24 text-white transition hover:brightness-125'

// Cross-fades with a small slide whenever `id` changes.
function Swap({ id, className, children }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={id}
        className={className}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

function Avatar({ person, className }) {
  return person.photo ? (
    <img src={person.photo} alt={person.name} className={`rounded-full border border-[#f1c277] object-cover ${className}`} />
  ) : (
    <span className={`block rounded-full border border-[#f1c277] bg-[#f6eee0] ${className}`} />
  )
}

/* ---------- section ---------- */

const item = rise(20, 0.35)

function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduceMotion = useReducedMotion()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const total = testimonials.length
  const go = (step) => setCurrentIndex((i) => (i + step + total) % total)
  const current = testimonials[currentIndex]
  const previous = testimonials[(currentIndex + total - 1) % total]
  const next = testimonials[(currentIndex + 1) % total]

  // Restarts after every change, so a click always gets a full interval.
  useEffect(() => {
    if (!inView || paused || reduceMotion) return undefined
    const timer = setTimeout(() => setCurrentIndex((i) => (i + 1) % testimonials.length), AUTO_ADVANCE_MS)
    return () => clearTimeout(timer)
  }, [inView, paused, reduceMotion, currentIndex])

  return (
    <MotionConfig reducedMotion="user">
      <Design width={1851} className="bg-linear-to-b from-[#fff1e0] to-[#f3bd70] text-[#2b171f]">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <div className="relative overflow-hidden">
            <Temples />
            <div className="relative px-16 pt-150 pb-43 lg:px-144 lg:pt-351">
              <motion.div
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                variants={{
                  hidden: { opacity: 0, scale: 0.95, y: 30 },
                  show: { opacity: 1, scale: 1, y: 0, transition: { delay: CARD_AT, duration: 0.35, ease: EASE } },
                }}
                className="relative rounded-[calc(var(--u)*36)] bg-white p-32 lg:h-901 lg:p-0"
              >
                <motion.div variants={phase(CONTENT_AT, 0.05)}>
                  <motion.div variants={item} className="lg:absolute lg:top-73 lg:left-77">
                    <h2 className="font-hand fs-62 leading-[1.05]">In Their Own Words</h2>
                    <p className="mt-21 fs-20 text-ink/85">What they carried with them from BACE into work and family life.</p>
                  </motion.div>
                  <motion.p variants={item} className="mt-24 fs-19 leading-[1.58] text-ink/80 lg:absolute lg:top-78 lg:right-134 lg:mt-0 lg:text-right">
                    Call <a href="tel:+919266877256" className="font-semibold text-ink">+91 92668 77256</a>
                    <br />
                    to visit a centre
                  </motion.p>

                  <motion.div variants={item} className="mt-32 lg:absolute lg:top-269 lg:left-393 lg:mt-0">
                    <div className="relative mx-auto h-380 w-325">
                      <svg viewBox="0 0 326 381" className="absolute inset-0 h-full w-full" aria-hidden="true">
                        <path d={arch} fill="#f6eee0" stroke="#f1c277" strokeWidth="1.500" />
                      </svg>
                      <Swap id={currentIndex} className="absolute inset-0 grid place-items-center">
                        {current.photo && <Avatar person={current} className="h-180 w-180" />}
                      </Swap>
                    </div>
                  </motion.div>

                  <motion.figure variants={item} className="mt-24 min-h-260 lg:absolute lg:top-267 lg:left-756 lg:mt-0 lg:h-370 lg:w-455">
                    <Swap id={currentIndex} className="h-full">
                      <blockquote aria-live="polite" className="fs-21.5 leading-[1.56] lg:h-294">{current.quote}</blockquote>
                      <figcaption className="mt-24 border-t border-[#efe7df] pt-20 lg:mt-0">
                        <p className="fs-27 leading-[1.3] font-semibold">{current.name}</p>
                        <p className="mt-4 fs-18 text-ink/80">{current.role}</p>
                      </figcaption>
                    </Swap>
                  </motion.figure>

                  <motion.div variants={item} className="mt-24 rounded-[calc(var(--u)*24)] bg-[#fef1e0] px-20 pt-16 pb-24 lg:absolute lg:top-473 lg:left-26 lg:mt-0 lg:min-h-175 lg:w-318 lg:pb-16">
                    <Swap id={currentIndex}>
                      <Avatar person={previous} className="h-66 w-66" />
                      <p className="mt-16 fs-18 leading-[1.55] font-semibold">{previous.name}</p>
                      <p className="fs-18 leading-[1.55] text-ink/80">{previous.role}</p>
                    </Swap>
                  </motion.div>
                  <motion.div variants={item} className="mt-16 overflow-hidden rounded-[calc(var(--u)*24)] bg-[#fef1e0] lg:absolute lg:top-270 lg:left-1249 lg:mt-0 lg:h-254 lg:w-297">
                    <Swap id={currentIndex}>
                      <div className="grid h-160 place-items-center bg-[#f6eee0]">
                        {next.photo && <Avatar person={next} className="h-110 w-110" />}
                      </div>
                      <div className="px-20 py-18 fs-18 leading-[1.55]">
                        <p className="font-semibold">{next.name}</p>
                        <p className="text-ink/80">{next.role}</p>
                      </div>
                    </Swap>
                  </motion.div>

                  <motion.div variants={item} className="mt-24 flex justify-between lg:mt-0">
                    <button type="button" aria-label="Previous story" onClick={() => go(-1)} className={`${arrow} lg:absolute lg:top-269 lg:left-288`}>
                      <FiArrowLeft />
                    </button>
                    <button type="button" aria-label="Next story" onClick={() => go(1)} className={`${arrow} lg:absolute lg:top-593 lg:left-1248`}>
                      <FiArrowRight />
                    </button>
                  </motion.div>

                  <motion.div variants={item} className="mt-32 flex flex-wrap gap-17 fs-18 font-medium lg:absolute lg:top-737 lg:left-77 lg:mt-0">
                    <a href="#" className="inline-flex h-62 items-center rounded-full bg-plum px-31 text-white">Visit a Centre</a>
                    <a href="#" className="inline-flex h-62 items-center rounded-full border border-plum px-31">See the Hostel</a>
                  </motion.div>
                  <motion.p variants={item} className="mt-24 fs-19 leading-[1.58] text-ink/80 lg:absolute lg:top-737 lg:right-134 lg:mt-0 lg:text-right">
                    Kirtan, classes and prasadam
                    <br />
                    at 17 centres across Delhi-NCR
                  </motion.p>
                </motion.div>
              </motion.div>
            </div>
          </div>
          <Diyas />
        </motion.div>
      </Design>
    </MotionConfig>
  )
}

export default Testimonials
