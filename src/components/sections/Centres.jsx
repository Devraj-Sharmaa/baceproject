import { useEffect, useRef } from 'react'
import { motion, MotionConfig, useAnimationFrame, useInView, useReducedMotion } from 'framer-motion'
import Design from './Design.jsx'
import Lines from './Lines.jsx'
import { EASE, phase, rise } from './motion.js'

/* ---------- data ---------- */

const regions = [
  {
    name: ['South Delhi'],
    count: '8 centres',
    centres: [
      ['Mayapur Dham', 'East of Kailash'],
      ['Srivas Angan Dham', 'Nehru Nagar'],
      ['Govardhan Dham', 'Govindpuri'],
      ['Gaur Dham', 'Gautam Nagar, near AIIMS'],
      ['Jagannath Puri Dham', 'Munirka'],
      ['Gambhira Dham', 'Moti Bagh'],
      ['Ekchakra Dham', 'Sarita Vihar'],
      ['Tughlakabad Centre', 'Tughlakabad'],
    ],
    offset: 'lg:mt-78',
  },
  {
    name: ['East and North Delhi'],
    count: '4 centres',
    centres: [
      ['Mamagacchi Dham', 'Mayur Vihar Phase 1'],
      ['Mathura Dham', 'Shakarpur'],
      ['Badrinath Dham', 'West Vinod Nagar'],
      ['Nadiya Dham', 'Vijay Nagar'],
    ],
  },
  {
    name: ['Greater Noida'],
    count: '3 centres',
    centres: [
      ['Braj Dham', 'Beta 1'],
      ['Govind Dham', 'Alpha 2'],
      ['Shantipur Dham', 'Alpha 1'],
    ],
    offset: 'lg:mt-78',
  },
  {
    name: ['Ghaziabad and', 'Gurugram'],
    count: '2 centres',
    centres: [
      ['Indraprastha Dham', 'Indirapuram'],
      ['Gurugram BACE', 'Cyber City'],
    ],
  },
]

// Extends a little past both edges so drifting lamps leave and re-enter off screen.
const river = 'M-60 990C200 1000 350 985 500 908C640 836 770 822 900 842C1040 866 1140 850 1260 800C1350 764 1440 738 1546 712'
const diyaStarts = [75, 482, 681, 898, 1149, 1392] // x positions in the design
const DRIFT = 6 // design units per second

/* ---------- sequence (seconds) ---------- */

const headingPhase = phase(0, 0.14)
const introPhase = phase(0.45, 0.18)
const cardsPhase = phase(1, 0.45)
const RIVER_AT = 3
const DIYAS_AT = 5.2
const DIYA_GAP = 0.25
const FOOTER_AT = DIYAS_AT + diyaStarts.length * DIYA_GAP + 0.4

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delayChildren: 0.25, staggerChildren: 0.06 } },
}
const row = rise(10, 0.4)

/* ---------- river ---------- */

function Diya({ index }) {
  return (
    <motion.g
      variants={{
        hidden: { opacity: 0, scale: 0 },
        show: { opacity: 1, scale: 1, transition: { delay: DIYAS_AT + index * DIYA_GAP, type: 'spring', stiffness: 260, damping: 15 } },
      }}
    >
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 4 + (index % 3) * 0.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}>
        <motion.circle cy="-8" r="26" fill="#fff" animate={{ opacity: [0.35, 0.7, 0.35] }} transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.25 }} />
        <path d="M0 -21C7 -12 9 -6 0 -2C-9 -6 -7 -12 0 -21Z" fill="#d64c38" />
        <path d="M0 -11C3 -7 3 -5 0 -4C-3 -5 -3 -7 0 -11Z" fill="#fff" />
        <path d="M-16 1H16C13 9 7 12 0 12S-13 9 -16 1Z" fill="#8b3b0f" />
      </motion.g>
    </motion.g>
  )
}

// Distance along the path at which it reaches a given x.
function lengthAtX(path, x) {
  let low = 0
  let high = path.getTotalLength()
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2
    if (path.getPointAtLength(mid).x < x) low = mid
    else high = mid
  }
  return low
}

function River({ play }) {
  const pathRef = useRef(null)
  const diyaRefs = useRef([])
  const offsets = useRef([])
  const travelled = useRef(0)
  const reduceMotion = useReducedMotion()

  // Puts each lamp on the curve, `travelled` units further along than where it began.
  const place = () => {
    const path = pathRef.current
    const total = path.getTotalLength()
    diyaRefs.current.forEach((el, i) => {
      const { x, y } = path.getPointAtLength((offsets.current[i] + travelled.current) % total)
      el.setAttribute('transform', `translate(${x} ${y - 6})`)
    })
  }

  useEffect(() => {
    offsets.current = diyaStarts.map((x) => lengthAtX(pathRef.current, x))
    place()
  }, [])

  useAnimationFrame((_, delta) => {
    if (!play || reduceMotion || offsets.current.length === 0) return
    travelled.current += (Math.min(delta, 100) / 1000) * DRIFT
    place()
  })

  return (
    <svg viewBox="0 662 1486 400" className="pointer-events-none absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
      <defs>
        <clipPath id="river-reveal">
          <motion.rect
            x="0"
            y="600"
            width="1486"
            height="520"
            style={{ originX: 0 }}
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: RIVER_AT, duration: 2.6, ease: 'easeInOut' } } }}
          />
        </clipPath>
      </defs>
      <g clipPath="url(#river-reveal)">
        <path ref={pathRef} d={river} fill="none" stroke="#fbdcb4" strokeWidth="106" />
        {[-30, -8, 14, 36].map((dy, i) => (
          <motion.g key={dy} animate={{ y: [0, i % 2 ? 4 : -4, 0] }} transition={{ duration: 10 + i, repeat: Infinity, ease: 'easeInOut' }}>
            <path d={river} transform={`translate(0 ${dy})`} fill="none" stroke="#e8ae72" strokeWidth="1.500" />
          </motion.g>
        ))}
      </g>
      {diyaStarts.map((x, i) => (
        <g key={x} ref={(el) => (diyaRefs.current[i] = el)}>
          <Diya index={i} />
        </g>
      ))}
    </svg>
  )
}

/* ---------- section ---------- */

function Marigold() {
  return (
    <svg viewBox="-12 -12 24 24" className="h-24 w-24" aria-hidden="true">
      <circle r="10.500" fill="#f3b255" stroke="#f3b255" strokeWidth="2" strokeDasharray="4 2.200" />
      <circle r="5" fill="none" stroke="#d0832f" strokeWidth="2" />
    </svg>
  )
}

function Centres() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <MotionConfig reducedMotion="user">
      <Design width={1486} className="bg-[#fef1e0] text-[#2b171f]">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="relative px-24 pt-56 pb-150 lg:pt-76 lg:pr-108 lg:pb-67 lg:pl-114"
        >
          <River play={inView} />
          <div className="relative flex flex-wrap items-start justify-between gap-24">
            <div>
              <motion.h2 variants={headingPhase} className="font-hand fs-53 leading-[1.132] max-sm:fs-40">
                <motion.span variants={rise(30)} className="block">17 BACE Centres</motion.span>
                <motion.span variants={rise(30)} className="block lg:pl-131">Across Delhi-NCR</motion.span>
              </motion.h2>
              <motion.div variants={introPhase}>
                <motion.p variants={rise(16)} className="mt-19 fs-17 leading-[1.59] text-ink/85 lg:pl-130">
                  <Lines items={['Find the centre closest to your college, office or home. Many', 'of them carry the names of holy dhams.']} />
                </motion.p>
              </motion.div>
            </div>
            <motion.div variants={introPhase}>
              <motion.a variants={rise(0)} href="#" className="mt-7 inline-flex h-49 items-center rounded-full bg-plum px-24 fs-16 font-medium text-white">
                See All Addresses
              </motion.a>
            </motion.div>
          </div>

          <motion.div variants={cardsPhase} className="relative mt-80 grid items-start gap-22 sm:grid-cols-2 lg:grid-cols-4">
            {regions.map((region) => (
              <motion.article
                key={region.count}
                variants={card}
                className={`rounded-[calc(var(--u)*20)] bg-white px-21 pt-22 pb-12 shadow-sm shadow-[#8b3b0f]/5 ${region.offset ?? ''}`}
              >
                <Marigold />
                <h3 className="mt-39 font-hand fs-25 leading-[1.2]">
                  {region.name.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </h3>
                <p className="fs-16 leading-[1.5] text-[#b4541b]">{region.count}</p>
                <ul className="mt-12 border-t border-[#f1ebe5]">
                  {region.centres.map(([name, place], i) => (
                    <motion.li
                      key={name}
                      variants={row}
                      className={`flex min-h-38 items-center justify-between gap-6 fs-14.5 ${i < region.centres.length - 1 ? 'border-b border-[#f1ebe5]' : ''}`}
                    >
                      <span className="font-semibold whitespace-nowrap">{name}</span>
                      <span className="text-right text-ink/80">{place}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>

          <motion.p
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: FOOTER_AT, duration: 0.8 } } }}
            className="relative mt-49 text-right fs-16 leading-[1.56] text-ink/85"
          >
            Not sure which one suits you?
            <br />
            Call{' '}
            <a href="tel:+919266877256" className="font-semibold text-ink">+91 92668 77256</a> and we will help you choose.
          </motion.p>
        </motion.div>
      </Design>
    </MotionConfig>
  )
}

export default Centres
