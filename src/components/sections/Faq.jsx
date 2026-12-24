import { useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useInView } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import Design from './Design.jsx'
import Lines from './Lines.jsx'
import { EASE, phase, rise } from './motion.js'

/* ---------- data ---------- */

// The first answer comes from the design. The others only repeat facts stated elsewhere
// on the page; fees and girls' programs are not stated anywhere, so they ask people to call.
const CALL = 'Please call +91 92668 77256 and we will help you.'
const questions = [
  {
    q: 'What is the full form of BACE in ISKCON?',
    answer: ['BACE stands for Bhaktivedanta Academy for Culture and Education. It is a place where', 'young people study the Bhagavad Gita and practise Krishna consciousness alongside', 'college or work.'],
  },
  { q: 'Who can stay at a BACE hostel?', answer: ['Subsidised boarding is open to unmarried boys who study or work in Delhi-NCR.'] },
  { q: 'What are the fees at ISKCON BACE Delhi?', answer: [CALL] },
  { q: 'Do I have to live in the hostel to join a course?', answer: ['No. Some come to a centre for classes. Others live in the hostel.'] },
  { q: 'Can girls join BACE programs?', answer: [CALL] },
  { q: 'Which BACE centre is near me?', answer: ['There are 17 centres across Delhi-NCR. Call +91 92668 77256 and we will help you choose.'] },
]

/* ---------- FAQ ---------- */

function Diya({ lit }) {
  return (
    <svg viewBox="-17 -22 34 36" className="h-36 w-34 shrink-0 overflow-visible" aria-hidden="true">
      {/* the wick (bati) is always there; the flame appears on it */}
      <path d="M0 1C-1 -3 1 -5 0 -8" fill="none" stroke="#3d1f2c" strokeWidth="2.6" strokeLinecap="round" />
      <motion.g style={{ originX: 0.5, originY: 1 }} initial={false} animate={{ scale: lit ? 1 : 0, opacity: lit ? 1 : 0 }}>
        <motion.g
          style={{ originX: 0.5, originY: 1 }}
          animate={{ scaleY: [1, 1.12, 0.94, 1.06, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          <path d="M0 -22C7 -14 8 -8 0 -5C-8 -8 -7 -14 0 -22Z" fill="#d64c38" />
          <path d="M0 -13C3 -10 3 -7 0 -6C-3 -7 -3 -10 0 -13Z" fill="#ffd58c" />
        </motion.g>
      </motion.g>
      <path d="M-16 1H16C13 9 7 12 0 12S-13 9 -16 1Z" fill="#8b3b0f" />
    </svg>
  )
}

function Question({ item, index, expanded, pinned, onToggle }) {
  return (
    <motion.li variants={rise(20, 0.55)} className="border-b border-[#f0dfca]">
      <h3>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`faq-${index}`}
          aria-disabled={pinned || undefined}
          onClick={pinned ? undefined : onToggle}
          className={`flex min-h-92 w-full items-center gap-27 text-left ${pinned ? 'cursor-default' : 'cursor-pointer'}`}
        >
          <Diya lit={expanded} />
          <span className="flex-1 fs-24 leading-[1.35] font-semibold">{item.q}</span>
          <span className={`grid h-50 w-50 shrink-0 place-items-center rounded-full border border-plum/60 fs-22 transition-colors ${expanded ? 'bg-plum text-white' : ''}`}>
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} className="block">
              <FiChevronDown aria-hidden="true" />
            </motion.span>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`faq-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="-mt-14 pt-14 pr-64 pb-26 pl-61 fs-15.5 leading-[1.8] text-ink/85">
              <Lines items={item.answer} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

/* ---------- temple horizon (coordinates from the 1728px-wide design, starting at y = 960) ---------- */

const PLUM = '#3a1631'
const RUST = '#b4541b'

// x, top of the dome, half width, colour
const temples = [
  [35, 1470, 95, PLUM],
  [186, 1508, 82, RUST],
  [375, 1440, 108, PLUM],
  [545, 1545, 72, PLUM],
  [625, 1568, 64, RUST],
  [1165, 1568, 64, RUST],
  [1375, 1440, 108, PLUM],
  [1595, 1505, 82, RUST],
  [1705, 1470, 95, PLUM],
]
// The wider temples are drawn last so they overlap their neighbours.
const paintOrder = [1, 4, 3, 2, 0, 5, 7, 6, 8]
// Rise order: from both edges towards the centre.
const riseRank = temples.map(([x]) => Math.min(x, 1728 - x)).map((d, _, all) => [...all].sort((a, b) => a - b).indexOf(d))

const clouds = [
  'M0 1470V1410C20 1400 36 1404 44 1412C50 1360 120 1330 160 1350C190 1310 270 1320 288 1376C330 1372 360 1394 368 1430C390 1434 396 1455 398 1470Z',
  'M420 1533V1482C440 1470 470 1470 484 1478C500 1438 570 1432 590 1470C630 1462 660 1480 660 1503C672 1508 676 1522 676 1533Z',
  'M1132 1533C1135 1515 1145 1505 1160 1503C1160 1480 1190 1462 1224 1470C1244 1432 1312 1438 1328 1478C1350 1470 1370 1474 1380 1482V1533Z',
  'M1335 1438V1400C1338 1370 1370 1346 1418 1350C1438 1290 1540 1270 1578 1326C1620 1300 1680 1320 1688 1372C1708 1374 1728 1384 1728 1400V1438Z',
]

// Seconds after the call-to-action comes into view.
const SUN_AT = 1.1
const TOWERS_AT = SUN_AT + 0.35
const TOWER_GAP = 0.16

function Temple({ x, top, w, color, delay }) {
  const neck = top + 18
  const base = neck + w * 2.1
  return (
    <motion.g variants={{ hidden: { y: 320 }, show: { y: 0, transition: { delay, duration: 1.1, ease: EASE } } }}>
      <path d={`M${x} ${top - 58}V${top}`} stroke={color} strokeWidth="4" />
      <motion.path
        d={`M${x + 2} ${top - 58}l48 14l-48 14Z`}
        fill="#d94f45"
        style={{ originX: 0, originY: 0.5 }}
        variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { delay: delay + 0.95, type: 'spring', stiffness: 300, damping: 12 } } }}
      />
      <circle cx={x} cy={top + 3} r="13" fill={color} />
      <rect x={x - w * 0.37} y={neck - 6} width={w * 0.74} height="12" rx="6" fill={color} />
      <path
        d={`M${x - w * 0.3} ${neck}H${x + w * 0.3}C${x + w * 0.45} ${neck + w * 0.8} ${x + w} ${neck + w} ${x + w} ${base}V1700H${x - w}V${base}C${x - w} ${neck + w} ${x - w * 0.45} ${neck + w * 0.8} ${x - w * 0.3} ${neck}Z`}
        fill={color}
      />
      <path d={`M${x - w - 8} ${base}H${x + w + 8}`} stroke={color} strokeWidth="12" />
      <path d={`M${x - w * 0.3} 1700V${base + 48}Q${x} ${base + 4} ${x + w * 0.3} ${base + 48}V1700Z`} fill="#f2b866" />
    </motion.g>
  )
}

const sunRise = {
  hidden: { opacity: 0, y: 80 },
  show: { opacity: 1, y: 0, transition: { delay: SUN_AT, duration: 2, ease: EASE } },
}

function Sun({ className, viewBox }) {
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      <motion.g variants={sunRise}>
        <motion.circle
          cx="348"
          cy="1164"
          r="62"
          fill="#f7c57a"
          variants={{ hidden: { scale: 0.6, opacity: 0 }, show: { scale: 1, opacity: 0.3, transition: { delay: SUN_AT + 0.8, duration: 1.8 } } }}
        />
        <circle cx="348" cy="1164" r="45" fill="#f3b766" />
        <circle cx="352" cy="1158" r="45" fill="none" stroke={PLUM} strokeWidth="2" />
      </motion.g>
    </svg>
  )
}

function Horizon() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'show' : 'hidden'} className="relative overflow-hidden bg-linear-to-b from-[#fef1e0] to-[#fad6a8] lg:h-736">
      <Sun viewBox="0 960 1728 736" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" />
      <Sun viewBox="270 1090 160 160" className="pointer-events-none absolute top-4 left-8 w-80 lg:hidden" />
      <motion.svg
        viewBox="0 960 1728 736"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        aria-hidden="true"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: TOWERS_AT + 0.6, duration: 1 } } }}
      >
        <motion.path
          d="M1264 1154q11 -10 23 0q11 -10 23 0M1327 1136q9 -8 18 0q9 -8 18 0M1334 1174q7 -7 14 0q7 -7 14 0"
          fill="none"
          stroke={PLUM}
          strokeWidth="2.500"
          animate={{ x: [0, 26, 0], y: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>

      <motion.div variants={phase(0, 0.2)} className="relative px-24 pt-64 text-center lg:pt-163">
        <motion.h2 variants={rise(30)} className="font-hand fs-61 leading-[1.15]">
          <span className="block">Come and See</span>
          <span className="block">a Centre for Yourself</span>
        </motion.h2>
        <motion.p variants={rise(24)} className="mt-22 fs-17 leading-[1.82] text-ink/85">
          <span className="lg:block">Tell us what interests you, meet us at the nearest centre, </span>
          <span className="lg:block">and join a Discover Yourself class.</span>
        </motion.p>
        <motion.div variants={phase(0, 0.18)} className="mt-22 flex flex-wrap justify-center gap-16 fs-17 font-medium">
          <motion.a variants={rise(18)} href="#" className="inline-flex h-56 items-center rounded-full bg-plum px-31 text-white">
            Visit a Centre
          </motion.a>
          <motion.a variants={rise(18)} href="tel:+919266877256" className="inline-flex h-56 items-center rounded-full border border-plum px-33">
            Call +91 92668 77256
          </motion.a>
        </motion.div>
      </motion.div>

      <svg viewBox="0 1270 1728 426" className="pointer-events-none mt-32 block w-full lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0" aria-hidden="true">
        <motion.g variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: TOWERS_AT + 0.3, duration: 1.4 } } }}>
          {clouds.map((d) => (
            <path key={d} d={d} fill="#fffaf3" stroke="#d9874a" strokeWidth="2.500" />
          ))}
        </motion.g>
        {paintOrder.map((i) => {
          const [x, top, w, color] = temples[i]
          return <Temple key={x} x={x} top={top} w={w} color={color} delay={TOWERS_AT + riseRank[i] * TOWER_GAP} />
        })}
      </svg>
    </motion.div>
  )
}

/* ---------- section ---------- */

function Faq() {
  const [open, setOpen] = useState(-1) // the first question is always open
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <MotionConfig reducedMotion="user">
      <Design width={1728} className="bg-[#fef1e0] text-[#2b171f]">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid gap-48 px-28 py-64 lg:grid-cols-[calc(var(--u)*539)_1fr] lg:gap-121 lg:pt-107 lg:pr-143 lg:pb-0 lg:pl-125"
        >
          <motion.div variants={phase(0, 0.22)}>
            <motion.h2 variants={rise(30)} className="font-hand fs-62 leading-[1.1]">
              <span className="block">Questions</span>
              <span className="block">About BACE</span>
            </motion.h2>
            <motion.p variants={rise(24)} className="mt-21 fs-17.5 leading-[1.77] text-ink/85">
              <Lines items={['Every question is welcome. If yours is not here, call', '+91 92668 77256.']} />
            </motion.p>
            <motion.div variants={rise(24)} className="mt-33 grid h-300 place-items-center rounded-[calc(var(--u)*22)] border border-[#f8d29c] bg-[#f6eee0] px-24 text-center fs-16 leading-[1.75] text-ink/80">
              <p>
                Place animated illustration:
                <br />
                Arjuna asking his questions on the chariot
              </p>
            </motion.div>
            <motion.blockquote variants={rise(24)} className="mt-36">
              <p lang="sa" className="fs-21 text-[#b4541b]">तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया</p>
              <p className="mt-14 fs-18 leading-[1.72]">
                <Lines items={['"Just try to learn the truth by approaching a spiritual master.', 'Inquire from him submissively and render service unto him."']} />
              </p>
              <cite className="mt-10 block fs-15 text-ink/80 not-italic">Bhagavad-gita As It Is 4.34</cite>
            </motion.blockquote>
          </motion.div>

          {/* starts after the left column */}
          <motion.ul variants={phase(0.9, 0.18)} className="self-start border-t border-[#f0dfca] lg:mt-14">
            {questions.map((item, i) => (
              <Question key={item.q} item={item} index={i} expanded={i === 0 || open === i} pinned={i === 0} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </motion.ul>
        </motion.div>

        <Horizon />
      </Design>
    </MotionConfig>
  )
}

export default Faq
