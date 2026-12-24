import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { FiBookOpen, FiChevronRight, FiHome } from 'react-icons/fi'
import goswami from '../assets/about/goswami.png'
import prabhupada from '../assets/about/prabhupada.png'
import students from '../assets/about/students.png'

/* ---------- icons not covered by react-icons ---------- */

const Line = ({ children }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    {children}
  </svg>
)

const LampIcon = () => (
  <Line>
    <path d="M16 3C20 8 21 11 19 13.500A3.800 3.800 0 0 1 13 13.500C11 11 12 8 16 3Z" />
    <path d="M3 20H29C27 26 22 29 16 29S5 26 3 20Z" />
  </Line>
)

const KartalIcon = () => (
  <Line>
    <circle cx="9.500" cy="21" r="6.500" />
    <circle cx="22.500" cy="21" r="6.500" />
    <circle cx="9.500" cy="21" r="1.800" />
    <circle cx="22.500" cy="21" r="1.800" />
    <path d="M9.500 14.500C9.500 5 22.500 5 22.500 14.500" />
  </Line>
)

const PrasadamIcon = () => (
  <Line>
    <path d="M3 18H29C28 25 23 29 16 29S4 25 3 18Z" />
    <path d="M7 18C8 12 12 10 16 10S24 12 25 18M16 10C15 6 18 3 22 4C22 8 19 10 16 10Z" />
  </Line>
)

const JapaIcon = () => (
  <Line>
    <circle cx="16" cy="13" r="9" strokeWidth="3.500" strokeDasharray="0.100 4.700" />
    <path d="M16 23V26M16 26L12 30M16 26L20 30" />
  </Line>
)

const TempleIcon = () => (
  <Line>
    <path d="M16 11V3L23 5.500L16 8M16 11C13 14 11 16 10 19H22C21 16 19 14 16 11ZM8 19L6 24H26L24 19M3 28H29" />
  </Line>
)

/* ---------- data ---------- */

// All positions use the pixel grid of the design (1842 units wide) and are
// converted to percentages, so the grid keeps its proportions at any size.
const HOUSE = { width: 130, height: 136 }
const columnX = (col) => 789 + col * 142.4
const rowY = [0, 149, 298, 447]
const GRID = { left: 789, width: 1053, height: 583 }

const tones = {
  gold: { fill: '#f3b766', text: '#3a1631' },
  plum: { fill: '#3a1631', text: '#ffffff' },
  rust: { fill: '#b4541b', text: '#ffffff' },
  brown: { fill: '#8b3b0f', text: '#ffffff' },
}

const filledBlocks = [
  { label: 'Arati', Icon: LampIcon, tone: 'gold', row: 0, col: 4 },
  { label: 'Gita study', Icon: FiBookOpen, tone: 'plum', row: 1, col: 2 },
  { label: 'Kirtan', Icon: KartalIcon, tone: 'rust', row: 1, col: 5 },
  { label: 'Prasadam', Icon: PrasadamIcon, tone: 'brown', row: 2, col: 1 },
  { label: 'Japa', Icon: JapaIcon, tone: 'rust', row: 2, col: 4 },
  { label: 'Hostel', Icon: FiHome, tone: 'plum', row: 3, col: 2 },
  { label: 'Festivals', Icon: TempleIcon, tone: 'gold', row: 3, col: 5 },
]

// First column used in each row; every row runs off the right edge.
const rowStart = [2, 1, 0, 1]
const emptyBlocks = rowStart.flatMap((start, row) =>
  Array.from({ length: 8 - start }, (_, i) => ({
    row,
    col: start + i,
    fill: row === 3 ? '#fdf0e0' : '#fce3c3',
  })),
)

const profiles = [
  {
    name: 'Srila Prabhupada',
    photo: prabhupada,
    lines: ['His Divine Grace A.C. Bhaktivedanta Swami', 'Prabhupada is the Founder-Acharya of ISKCON.', 'Every course rests on his books.'],
  },
  {
    name: 'HH Gopal Krishna Goswami',
    photo: goswami,
    lines: ['His Holiness inspired the first BACE centre, which', 'opened in East of Kailash in 2004.'],
  },
  {
    name: 'Our Students',
    photo: students,
    lines: ['Some come to a centre for classes. Others live in the', 'hostel and begin the day with Mangal Arati.'],
  },
]

/* ---------- animation sequence ---------- */

const EASE = [0.2, 0.7, 0.2, 1]
// Each phase has its own stagger group; delayChildren sets when the phase starts.
const phase = (delayChildren, staggerChildren) => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})
const textPhase = phase(0, 0.14) // 1. left text
const emptyPhase = phase(0.9, 0.025) // 2. empty houses
const filledPhase = phase(2.1, 0.18) // 3. coloured houses
const profilePhase = phase(3.6, 0.2) // 4. portraits

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}
const settle = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}
const pop = {
  hidden: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 17 } },
}

/* ---------- house grid ---------- */

const housePath =
  'M65 0C72 7 78 10 87 11C97 11 105 17 107 26C120 26 130 36 130 50V136H0V50C0 36 10 26 23 26C25 17 33 11 43 11C52 10 58 7 65 0Z'

const place = ({ row, col }) => ({
  left: `${((columnX(col) - GRID.left) / GRID.width) * 100}%`,
  top: `${(rowY[row] / GRID.height) * 100}%`,
  width: `${(HOUSE.width / GRID.width) * 100}%`,
  height: `${(HOUSE.height / GRID.height) * 100}%`,
})

function House({ fill }) {
  return (
    <svg viewBox="0 0 130 136" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <path d={housePath} fill={fill} />
    </svg>
  )
}

function HouseGrid() {
  return (
    <div className="relative aspect-[1053/583] w-full overflow-hidden [container-type:inline-size]">
      <motion.div variants={emptyPhase} aria-hidden="true">
        {emptyBlocks.map((block) => (
          <motion.div key={`${block.row}-${block.col}`} variants={settle} className="absolute" style={place(block)}>
            <House fill={block.fill} />
          </motion.div>
        ))}
      </motion.div>

      <motion.ul variants={filledPhase}>
        {filledBlocks.map((block) => {
          const { fill, text } = tones[block.tone]
          return (
            <motion.li key={block.label} variants={pop} className="absolute" style={{ ...place(block), color: text }}>
              <House fill={fill} />
              <span className="absolute inset-x-0 top-[31%] mx-auto grid h-[4cqw] w-[4cqw] place-items-center text-[3.8cqw]">
                <block.Icon />
              </span>
              <span className="absolute inset-x-0 top-[73%] text-center text-[max(8.5px,1.7cqw)] leading-none font-medium whitespace-nowrap">
                {block.label}
              </span>
            </motion.li>
          )
        })}
      </motion.ul>
    </div>
  )
}

/* ---------- profile cards ---------- */

// Same sunburst as the timeline medals: two rings of 12 petals.
const orangePetals = Array.from({ length: 12 }, (_, i) => i * 30 + 22.5)
const palePetals = Array.from({ length: 12 }, (_, i) => i * 30 + 7.5)

function Mandala() {
  const reduceMotion = useReducedMotion()
  return (
    <motion.svg
      viewBox="-80 -80 160 160"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      animate={reduceMotion ? undefined : { rotate: 360 }}
      transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
    >
      {orangePetals.map((angle) => (
        <path key={angle} d="M0 -79L17 -64L13 -45H-13L-17 -64Z" transform={`rotate(${angle})`} fill="#f3ba6c" stroke="#e29c4a" strokeLinejoin="round" />
      ))}
      {palePetals.map((angle) => (
        <path key={angle} d="M0 -72Q13 -65 16 -50L0 -44L-16 -50Q-13 -65 0 -72Z" transform={`rotate(${angle})`} fill="#fbe3bd" stroke="#e29c4a" strokeLinejoin="round" />
      ))}
    </motion.svg>
  )
}

function ProfileCard({ name, photo, lines }) {
  return (
    <motion.li variants={rise} className="flex flex-col items-center text-center">
      <div className="relative h-32 w-32 lg:h-[7.65cqw] lg:w-[7.65cqw]">
        <Mandala />
        <img src={photo} alt={name} className="absolute inset-[13%] h-[74%] w-[74%] rounded-full border border-[#d65a3f] object-cover" />
      </div>
      <h3 className="mt-4 text-xl font-semibold lg:mt-[1.03cqw] lg:text-[1.52cqw] lg:leading-[1.95cqw]">{name}</h3>
      <p className="mt-1 max-w-xs text-sm leading-6 text-ink/80 lg:mt-[0.27cqw] lg:max-w-none lg:text-[1.06cqw] lg:leading-[1.63cqw]">
        {lines.map((line) => (
          <span key={line} className="lg:block">{line} </span>
        ))}
      </p>
    </motion.li>
  )
}

/* ---------- section ---------- */

function About() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        className="overflow-hidden bg-white text-[#2b171f]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="mx-auto max-w-[1440px] [container-type:inline-size]">
          <div className="lg:grid lg:grid-cols-[789fr_1053fr]">
            <motion.div variants={textPhase} className="px-5 pt-14 sm:px-10 lg:pt-[6.5cqw] lg:pr-0 lg:pl-[7.27cqw]">
              <motion.h2 variants={rise} className="font-hand text-4xl leading-tight whitespace-nowrap sm:text-5xl lg:text-[3.55cqw] lg:leading-[4cqw]">
                What Is BACE?
              </motion.h2>
              <motion.p variants={rise} className="mt-3 font-hand text-2xl leading-snug text-[#b4541b] lg:mt-[1.17cqw] lg:text-[2.07cqw] lg:leading-[2.55cqw]">
                Bhaktivedanta Academy
                <br />
                for Culture and Education
              </motion.p>
              <motion.p variants={rise} className="mt-4 max-w-md text-[15px] leading-7 lg:mt-[0.81cqw] lg:max-w-none lg:text-[1.17cqw] lg:leading-[1.79cqw]">
                <span className="lg:block">A non-profit where young people learn to live by the </span>
                <span className="lg:block">teachings of the Bhagavad Gita while they carry on with </span>
                <span className="lg:block">college or work.</span>
              </motion.p>
              <motion.div variants={rise} className="mt-5 lg:mt-[2.5cqw]">
                <a href="#" className="group inline-flex items-center gap-3 text-sm font-semibold lg:gap-[0.8cqw] lg:text-[1.1cqw]">
                  <span className="border-b border-current pb-px">Read our story</span>
                  <FiChevronRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </motion.div>
            </motion.div>

            <div className="mt-10 pl-5 sm:pl-10 lg:mt-[4.29cqw] lg:pl-0">
              <HouseGrid />
            </div>
          </div>

          <motion.ul
            variants={profilePhase}
            className="grid gap-10 px-5 pt-12 pb-16 sm:grid-cols-3 sm:gap-4 lg:gap-0 lg:pt-[2.66cqw] lg:pr-[4.83cqw] lg:pb-[3.5cqw] lg:pl-[4.67cqw]"
          >
            {profiles.map((profile) => (
              <ProfileCard key={profile.name} {...profile} />
            ))}
          </motion.ul>
        </div>
      </motion.section>
    </MotionConfig>
  )
}

export default About
