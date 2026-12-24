import { useRef } from 'react'
import { motion, MotionConfig, useInView } from 'framer-motion'
import { FiBookOpen, FiHome, FiMoon, FiSun, FiSunrise } from 'react-icons/fi'
import Design from './Design.jsx'
import Lines from './Lines.jsx'

/* ---------- icons ---------- */

const Glyph = ({ d, ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d={d} />
  </svg>
)
const Bowl = (props) => <Glyph {...props} d="M3 13H21C20.500 18 17 20 12 20S3.500 18 3 13ZM6 13C7 9.500 9 8.500 12 8.500S17 9.500 18 13M12 8.500C11.500 6 13 4.500 16 5C16 7.500 14.500 8.500 12 8.500" />
const Lamp = (props) => <Glyph {...props} d="M12 3C15 7 15.500 8 14.500 10A2.700 2.700 0 0 1 9.500 10C8.500 8 9 7 12 3ZM4 15H20C18.500 19 15.500 21 12 21S5.500 19 4 15Z" />

/* ---------- data ---------- */

const day = [
  { time: 'Morning', Icon: FiSunrise, lines: ['Mangal Arati, meditation on the holy name, a', 'class from scripture, then prasadam'] },
  { time: 'Daytime', Icon: FiSun, lines: ['College, office or your own studies'] },
  { time: 'Evening', Icon: FiMoon, lines: ['Study, some service in the house, and', 'prasadam together'] },
]

const features = [
  { title: 'Pure Prasadam', Icon: Bowl, lines: ['Vegetarian meals, offered to Lord Krishna', 'first.'] },
  { title: 'A Place to Study', Icon: FiBookOpen, lines: ['A study library, and a meditation room to', 'sit quietly.'] },
  { title: 'Caring Seniors', Icon: Lamp, lines: ['They guide you in studies, work and', 'spiritual life.'] },
  { title: 'Good Company', Icon: FiHome, lines: ['A safe, peaceful house with friends who', 'share your values.'] },
]

// Marigold garland (in the reference image's coordinates): five hanging strings
// joined by four swags. The array order is the order in which flowers appear:
// string, swag, string, swag ... from left to right and top to bottom.
const posts = [
  { x: 686, drop: 6 },
  { x: 860, drop: 3 },
  { x: 1034, drop: 4 },
  { x: 1208, drop: 3 },
  { x: 1382, drop: 6 },
]
const flowers = posts.flatMap((post, p) => {
  const string = Array.from({ length: post.drop + 1 }, (_, i) => ({ x: post.x, y: 84 + i * 18, red: i === post.drop }))
  if (p === posts.length - 1) return string
  const swag = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 1) / 10
    return { x: post.x + 174 * t, y: 96 + 4 * 42 * t * (1 - t), red: i % 2 === 0 }
  })
  return [...string, ...swag]
})

/* ---------- animation sequence (seconds) ---------- */

const EASE = [0.2, 0.7, 0.2, 1]
const GARLAND_AT = 0.6
const FLOWER_GAP = 0.03
const TEXT_AT = GARLAND_AT + flowers.length * FLOWER_GAP + 0.1
const BOTTOM_AT = TEXT_AT + 0.6

const phase = (delayChildren, staggerChildren = 0) => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})
const headingPhase = phase(0, 0.12) // 1. headings (and the frame the garland hangs on)
const garlandPhase = phase(GARLAND_AT, FLOWER_GAP) // 2. flowers, one by one
const textPhase = phase(TEXT_AT, 0.18) // 3. paragraph and button
const dayPhase = phase(BOTTOM_AT, 0.14) // 4. bottom section
const gridPhase = phase(BOTTOM_AT + 0.15, 0.16)

const rise = (y) => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
})
const slideUp = rise(24)
const slideIn = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
}
const fromBelow = rise(40)
const bloom = {
  hidden: { opacity: 0, scale: 0 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 16 } },
}
const drawX = { hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } } }
const drawY = { hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.7, ease: EASE } } }

/* ---------- pieces ---------- */

function Garland() {
  return (
    <motion.svg
      variants={garlandPhase}
      viewBox="672 70 724 398"
      className="pointer-events-none absolute -top-11 -left-14 w-[calc(100%+var(--u)*28)]"
      aria-hidden="true"
    >
      {flowers.map((f, i) => (
        <motion.g key={i} variants={bloom}>
          <circle cx={f.x} cy={f.y} r="10" fill={f.red ? '#d64c38' : '#f3b255'} stroke={f.red ? '#d64c38' : '#f3b255'} strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx={f.x} cy={f.y} r="4.500" fill="none" stroke={f.red ? '#a8321f' : '#d0832f'} strokeWidth="1.5" />
        </motion.g>
      ))}
    </motion.svg>
  )
}

/* ---------- section ---------- */

function Hostel() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <MotionConfig reducedMotion="user">
      <Design width={1496} className="bg-white text-[#2b171f]">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid gap-48 px-24 py-56 lg:grid-cols-[minmax(0,485fr)_minmax(0,696fr)] lg:gap-83 lg:pt-81 lg:pr-114 lg:pb-77 lg:pl-118"
        >
          <div>
            <motion.h2 variants={headingPhase} className="font-hand fs-53 leading-[1.134]">
              <motion.span variants={slideUp} className="block">A Spiritual Hostel</motion.span>
              <motion.span variants={slideUp} className="block">in Delhi-NCR</motion.span>
              <motion.span variants={slideUp} className="block text-[#b4541b]">for Students and</motion.span>
              <motion.span variants={slideUp} className="block text-[#b4541b]">Working Boys</motion.span>
            </motion.h2>

            <motion.div variants={textPhase}>
              <motion.p variants={slideIn} className="mt-20 fs-17 leading-[1.59] text-ink/85">
                <Lines items={['Moving to Delhi for college or a first job can be lonely. At a', 'BACE hostel you come home to friends, satvik prasadam and a', 'quiet place to study. Boarding is subsidised and open to', 'unmarried boys.']} />
              </motion.p>
              <motion.div variants={slideIn} className="mt-26">
                <a href="#" className="inline-flex h-48 items-center rounded-full bg-plum px-24 fs-15 font-medium text-white">
                  Ask About a Room
                </a>
              </motion.div>
            </motion.div>

            <motion.div variants={dayPhase}>
              <motion.h3 variants={fromBelow} className="mt-72 font-hand fs-30 leading-[1.2]">
                A Day at the Hostel
              </motion.h3>
              <motion.ul variants={phase(0.1, 0.14)} className="mt-19">
                {day.map(({ time, Icon, lines }, i) => (
                  <motion.li
                    key={time}
                    variants={fromBelow}
                    className={`grid grid-cols-[calc(var(--u)*46)_calc(var(--u)*127)_1fr] items-start border-t border-[#ece3da] py-17 ${i === day.length - 1 ? 'pb-0' : ''}`}
                  >
                    <Icon className="mt-2 h-26 w-26 text-[#b4541b]" aria-hidden="true" />
                    <span className="fs-22 leading-[1.2] font-semibold">{time}</span>
                    <p className="fs-15.5 leading-[1.55] text-ink/85">
                      <Lines items={lines} />
                    </p>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>

          <div>
            <motion.div variants={headingPhase}>
              <motion.div variants={slideUp} className="relative h-398 rounded-[calc(var(--u)*16)] bg-[#f6eee0]">
                <p className="absolute inset-x-24 top-1/2 translate-y-10 text-center fs-15.5 text-ink/80">
                  Place photo or animation: residents taking prasadam
                </p>
              </motion.div>
            </motion.div>
            {/* the garland is a sibling of the frame so it follows its own timing */}
            <div className="relative -mt-398 h-398">
              <Garland />
            </div>

            <motion.ul variants={gridPhase} className="mt-38 grid sm:grid-cols-2">
              {features.map(({ title, Icon, lines }, i) => (
                <motion.li key={title} variants={fromBelow} className={`relative py-6 ${i % 2 ? 'sm:pl-31' : 'sm:pr-20'} ${i < 2 ? 'pb-24' : 'pt-27'}`}>
                  {i % 2 === 1 && (
                    <motion.span variants={drawY} style={{ originY: 0 }} className="absolute inset-y-0 left-0 hidden w-px bg-[#ece3da] sm:block" />
                  )}
                  {i < 2 && (
                    <motion.span variants={drawX} style={{ originX: 0 }} className="absolute inset-x-0 bottom-0 h-px bg-[#ece3da]" />
                  )}
                  <span className="grid h-63 w-60 place-items-center bg-[#fce3c3] pt-8 text-[#8b3b0f] [clip-path:polygon(50%_0,66%_13%,85%_17%,100%_32%,100%_100%,0_100%,0_32%,15%_17%,34%_13%)]">
                    <Icon className="h-28 w-28" aria-hidden="true" />
                  </span>
                  <h3 className="mt-12 fs-22 leading-[1.25] font-semibold">{title}</h3>
                  <p className="mt-9 fs-15.5 leading-[1.55] text-ink/85">
                    <Lines items={lines} />
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </Design>
    </MotionConfig>
  )
}

export default Hostel
