import { useRef } from 'react'
import { motion, MotionConfig, useInView } from 'framer-motion'
import { FiChevronRight } from 'react-icons/fi'
import advanced from '../../assets/courses/advanced.png'
import basic from '../../assets/courses/basic.png'
import discover from '../../assets/courses/discover.png'
import Design from './Design.jsx'
import Lines from './Lines.jsx'
import { EASE, phase, rise } from './motion.js'

/* ---------- data ---------- */

// Petals as [angle from upright, length, colour]. More and wider petals = further along.
const lotus = {
  bud: [[-22, 68, '#e8884a'], [22, 68, '#e8884a'], [0, 84, '#f3b766']],
  half: [[-70, 66, '#d64c38'], [70, 66, '#d64c38'], [-38, 80, '#e8884a'], [38, 80, '#e8884a'], [0, 90, '#f3b766']],
  full: [[-78, 80, '#d64c38'], [78, 80, '#d64c38'], [-54, 86, '#e8884a'], [54, 86, '#e8884a'], [-28, 94, '#f3b766'], [28, 94, '#f3b766'], [0, 100, '#fce3c3']],
}

const courses = [
  { number: '01', title: 'Discover Yourself', meta: 'First step, for newcomers', photo: discover, petals: lotus.bud, lines: ['The basics of body, mind and soul.'] },
  { number: '02', title: 'Basic Program', meta: '2 years, Units 1 to 4', photo: basic, petals: lotus.half, lines: ['Karma and yoga in the Bhagavad Gita, the mind and its habits,', 'and an attitude of service.'] },
  { number: '03', title: 'Advanced Program', meta: '3 years, Units 5 to 10', photo: advanced, petals: lotus.full, lines: ['Character and leadership, through the lives of great kings and', 'sages.'] },
]

/* ---------- sequence (seconds) ---------- */

const ROWS_AT = 0.7
const ROW_GAP = 1.2
const QUOTE_AT = ROWS_AT + courses.length * ROW_GAP + 0.9

const up = (delay) => ({
  hidden: { opacity: 0, y: 70 },
  show: { opacity: 1, y: 0, transition: { duration: 1.6, ease: EASE, delay } },
})
// A variant's own `delay` replaces any stagger from a parent, so each delay below is
// counted from the moment the section appears.
// Centre petal first, then each pair unfolds outwards from the upright position.
const petal = (at) => ({
  hidden: { rotate: 0, scaleY: 0.4, opacity: 0 },
  show: (angle) => ({
    rotate: angle,
    scaleY: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: [0.33, 0.1, 0.2, 1], delay: at + 0.2 + (Math.abs(angle) / 30) * 0.25 },
  }),
})

/* ---------- pieces ---------- */

function Lotus({ petals, at }) {
  return (
    <svg viewBox="-80 -105 160 125" className="h-113 w-145" aria-hidden="true">
      {petals.map(([angle, length, fill]) => (
        <motion.path
          key={angle}
          variants={petal(at)}
          custom={angle}
          style={{ originX: 0.5, originY: 1 }}
          d={`M0 0C-22 ${-length * 0.3} -14 ${-length * 0.75} 0 ${-length}C14 ${-length * 0.75} 22 ${-length * 0.3} 0 0Z`}
          fill={fill}
          stroke="#c8652c"
          strokeWidth="1"
        />
      ))}
      <path d="M-56 6H56M-30 15H30" stroke="#c8804a" strokeWidth="2.500" />
    </svg>
  )
}

function Courses() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <MotionConfig reducedMotion="user">
      <Design width={1866} className="bg-white text-[#2b171f]">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="px-28 py-64 lg:pt-96 lg:pr-133 lg:pb-60 lg:pl-158"
        >
          <motion.header variants={phase(0, 0.14)}>
            <h2 className="font-hand fs-66 leading-[1.15]">
              <motion.span variants={rise(30)} className="block">Bhagavad Gita Courses,</motion.span>
              <motion.span variants={rise(30)} className="block">One Step at a Time</motion.span>
            </h2>
            <motion.div variants={rise(16)} className="mt-21 flex flex-wrap items-center justify-between gap-16 fs-19">
              <p className="text-ink/85">You need no background in scripture to begin.</p>
              <a href="#" className="inline-flex items-center gap-14 font-semibold">
                <span className="underline underline-offset-4">Start with Discover Yourself</span>
                <FiChevronRight aria-hidden="true" />
              </a>
            </motion.div>
          </motion.header>

          <ol className="mt-54 border-t border-[#efeae5]">
            {courses.map((course, i) => {
              const at = ROWS_AT + i * ROW_GAP
              return (
                <li
                  key={course.number}
                  className="grid items-start gap-24 border-b border-[#efeae5] py-32 sm:grid-cols-[minmax(0,335fr)_minmax(0,1051fr)] lg:grid-cols-[calc(var(--u)*335)_calc(var(--u)*358)_calc(var(--u)*112)_1fr] lg:gap-0"
                >
                  <motion.img
                    variants={up(at)}
                    src={course.photo}
                    alt={`${course.title} class`}
                    className="aspect-[335/207] w-full rounded-[calc(var(--u)*20)] object-cover"
                  />
                  <div className="hidden h-207 items-center justify-center pl-86 lg:flex">
                    <Lotus petals={course.petals} at={at} />
                  </div>
                  <motion.span variants={up(at + 0.2)} className="hidden pt-22 font-hand fs-29 leading-[1.5] lg:block">
                    {course.number}
                  </motion.span>
                  <motion.div variants={up(at + 0.35)} className="lg:pt-16">
                    <h3 className="font-hand fs-41 leading-[1.07]">{course.title}</h3>
                    <p className="mt-10 fs-26 leading-[1.3] font-semibold text-[#b4541b]">{course.meta}</p>
                    <p className="mt-7 fs-19 leading-[1.74] text-ink/85">
                      <Lines items={course.lines} />
                    </p>
                  </motion.div>
                </li>
              )
            })}
          </ol>

          <motion.blockquote variants={phase(QUOTE_AT, 0.3)} className="mt-60 text-center">
            <motion.p variants={rise(24)} lang="sa" className="fs-32 leading-[1.5] text-[#b4541b]">
              न हि ज्ञानेन सदृशं पवित्रमिह विद्यते
            </motion.p>
            <motion.p variants={rise(24)} className="mt-17 font-hand fs-39 leading-[1.26]">
              <Lines items={['"In this world, there is nothing so sublime and pure as', 'transcendental knowledge."']} />
            </motion.p>
            <motion.cite variants={rise(16)} className="mt-18 block fs-18 text-ink/80 not-italic">
              Bhagavad-gita As It Is 4.38
            </motion.cite>
          </motion.blockquote>
        </motion.div>
      </Design>
    </MotionConfig>
  )
}

export default Courses
