import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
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

const TOWER_GAP = 0.22
const CARD_AT = 1.8
const CONTENT_AT = 2.4
const LAMP_COUNT = 13
const LAMP_DRIFT_SECONDS = 36 // time for a lamp to cross the section

/* ---------- towers ---------- */

const towerRise = (order) => ({
  hidden: { y: 1300 },
  show: { y: 0, transition: { delay: order * TOWER_GAP, duration: 1, ease: EASE } },
})

function Flag({ x, top, pole, size, color, order }) {
  return (
    <>
      <path d={`M${x} ${top}V${top + pole}`} stroke={color} strokeWidth="5" />
      <motion.path
        d={`M${x} ${top}l${size} ${size * 0.52}l${-size} ${size * 0.52}Z`}
        fill="#d94f45"
        style={{ originX: 0, originY: 0.5 }}
        variants={{
          hidden: { scale: 0 },
          show: { scale: 1, transition: { delay: order * TOWER_GAP + 0.85, type: 'spring', stiffness: 300, damping: 12 } },
        }}
      />
    </>
  )
}

function SideTower({ order }) {
  return (
    <motion.g variants={towerRise(order)} fill="#b4541b">
      <Flag x={64} top={445} pole={115} size={52} color="#b4541b" order={order} />
      <ellipse cx="64" cy="581" rx="17" ry="28" />
      <ellipse cx="64" cy="623" rx="48" ry="19" />
      <path d="M30 634H98C105 730 135 830 152 900L194 1100V1300H-60V880C-10 800 22 720 30 634Z" />
    </motion.g>
  )
}

// Curved spire body from the neck down to the foot of the section, with ledges and a doorway.
function TowerBody({ x, top, neck, half, color }) {
  const base = 1190
  return (
    <>
      <path
        d={`M${x - neck} ${top}H${x + neck}C${x + neck + 30} ${top + 300} ${x + half} ${top + 420} ${x + half} ${base}V1300H${x - half}V${base}C${x - half} ${top + 420} ${x - neck - 30} ${top + 300} ${x - neck} ${top}Z`}
        fill={color}
      />
      <path d={`M${x - half - 16} ${base}H${x + half + 16}`} stroke={color} strokeWidth="24" strokeLinecap="round" />
      {[0.3, 0.55, 0.8].map((t) => (
        <path key={t} d={`M${x - neck - (half - neck) * t} ${top + (base - top) * t}h${2 * (neck + (half - neck) * t)}`} stroke="#f7c98c" strokeWidth="7" />
      ))}
      <path d={`M${x - half * 0.3} 1300V1110Q${x} 1010 ${x + half * 0.3} 1110V1300Z`} fill="#f2b866" />
    </>
  )
}

// Rise order runs left to right: 0 side, 1 small, 2 centre, 3 small, 4 side.
function Temples() {
  return (
    <svg viewBox="0 0 1851 1295" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <SideTower order={0} />
      {[[355, 1], [1507, 3]].map(([x, order]) => (
        <motion.g key={x} variants={towerRise(order)} fill="#db8a3a">
          <Flag x={x} top={122} pole={140} size={57} color="#db8a3a" order={order} />
          <ellipse cx={x} cy="292" rx="19" ry="33" />
          <ellipse cx={x} cy="341" rx="53" ry="20" />
          <TowerBody x={x} top={350} neck={36} half={190} color="#db8a3a" />
        </motion.g>
      ))}
      <motion.g variants={towerRise(2)} fill="#b4541b">
        <Flag x={931} top={40} pole={150} size={77} color="#b4541b" order={2} />
        <ellipse cx="931" cy="222" rx="27" ry="36" />
        <ellipse cx="931" cy="280" rx="74" ry="24" />
        <TowerBody x={931} top={292} neck={48} half={275} color="#b4541b" />
      </motion.g>
      <g transform="translate(1733 0)">
        <SideTower order={4} />
      </g>
    </svg>
  )
}

/* ---------- lamps ---------- */

// Every lamp is always lit; the whole row floats from left to right. It holds two identical
// sets, so moving by one set loops without a seam.
function Diyas() {
  return (
    <div className="overflow-hidden bg-plum" aria-hidden="true">
      <motion.div
        className="flex h-155 w-max items-center"
        animate={{ x: ['-50%', '0%'] }}
        transition={{ duration: LAMP_DRIFT_SECONDS, repeat: Infinity, ease: 'linear' }}
      >
        {Array.from({ length: LAMP_COUNT * 2 }, (_, i) => (
          <div key={i} className="grid w-142.4 shrink-0 place-items-center">
            <svg viewBox="-60 -70 120 130" className="h-130 w-106">
              <defs>
                <radialGradient id={`glow-${i}`}>
                  <stop offset="0%" stopColor="#f7b955" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#f7b955" stopOpacity="0" />
                </radialGradient>
              </defs>
              <motion.g
                animate={{ scaleY: [1, 1.08, 0.95, 1.04, 1], opacity: [1, 0.85, 1, 0.9, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                style={{ originX: 0.5, originY: 0.75 }}
              >
                <circle cy="-4" r="58" fill={`url(#glow-${i})`} />
                <path d="M0 -20C11 -6 12 4 0 10C-12 4 -11 -6 0 -20Z" fill="#ffc261" />
                <path d="M0 -6C4 0 4 5 0 7C-4 5 -4 0 0 -6Z" fill="#fff" />
              </motion.g>
              <path d="M-31 17H31V20C27 33 15 39 0 39S-27 33 -31 20Z" fill="#e08f3d" />
              <path d="M-31 17H31" stroke="#ffd58c" strokeWidth="3" />
            </svg>
          </div>
        ))}
      </motion.div>
    </div>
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

const item = rise(24, 0.6)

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
                  show: { opacity: 1, scale: 1, y: 0, transition: { delay: CARD_AT, duration: 0.7, ease: EASE } },
                }}
                className="relative rounded-[calc(var(--u)*36)] bg-white/80 p-32 lg:h-901 lg:p-0"
              >
                <motion.div variants={phase(CONTENT_AT, 0.15)}>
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
