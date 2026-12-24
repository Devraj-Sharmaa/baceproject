import { useRef } from 'react'
import { motion, MotionConfig, useInView } from 'framer-motion'
import { FaFacebookF } from 'react-icons/fa'
import Logo from '../Logo.jsx'
import Design from './Design.jsx'
import Lines from './Lines.jsx'
import { EASE, phase, rise } from './motion.js'

/* ---------- data ---------- */

const columns = [
  { title: 'BACE', links: ['About', 'Hostel and centres', 'Festivals'] },
  { title: 'Programs', links: ['Courses', 'College programs', 'Prajna contest'] },
  { title: 'Take Part', links: ['Visit a centre', 'Volunteer', 'Donate'] },
]
const mantra = ['Hare Krishna Hare Krishna Krishna Krishna Hare Hare', 'Hare Rama Hare Rama Rama Rama Hare Hare']

/* ---------- mantra marquee ---------- */

// Two identical halves; sliding by exactly one half makes the loop seamless.
// Each half holds the mantra twice so it is always wider than the screen.
function Mantra() {
  return (
    <div className="overflow-hidden pt-5">
      <p className="sr-only">{mantra.join(' ')}</p>
      <motion.div
        aria-hidden="true"
        className="flex w-max py-3 font-hand text-[clamp(20px,2.2vw,34px)] whitespace-nowrap text-gold"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {[...mantra, ...mantra].map((line, i) => (
              <span key={i} className="pr-[2.2em]">{line}</span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ---------- section ---------- */

const soft = rise(30, 1)

function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <MotionConfig reducedMotion="user">
      <footer className="bg-plum text-[#fdf2e2]">
        <Mantra />
        <Design width={1756}>
          <motion.div ref={ref} initial="hidden" animate={inView ? 'show' : 'hidden'} className="px-28 pb-34 lg:px-148">
            <div className="mt-20 grid gap-40 border-t border-white/12 pt-20 lg:grid-cols-[1fr_calc(var(--u)*265)_calc(var(--u)*266)_calc(var(--u)*205)] lg:gap-0">
              <motion.div variants={soft}>
                <Logo className="w-87" />
                <p className="mt-24 fs-16 leading-[1.75] text-[#fdf2e2]/80">
                  <Lines items={['Bhaktivedanta Academy for Culture and Education. A', 'non-profit serving youth through culture, education and', 'values since 2004.']} />
                </p>
                <a href="mailto:info@baceservices.org" className="mt-22 block fs-16 font-semibold">info@baceservices.org</a>
                <a href="#" aria-label="Facebook" className="mt-18 ml-5 inline-block fs-20">
                  <FaFacebookF />
                </a>
              </motion.div>

              {/* the three link columns follow one another; their links follow inside */}
              <motion.div variants={phase(0.5, 0.35)} className="contents">
                {columns.map((column) => (
                  <motion.nav
                    key={column.title}
                    aria-label={column.title}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delayChildren: 0.25, staggerChildren: 0.14 } },
                    }}
                    className="lg:pt-24"
                  >
                    <h3 className="font-hand fs-27 leading-[1.4] text-gold">{column.title}</h3>
                    <ul className="mt-14 space-y-18 fs-16 text-[#fdf2e2]/80">
                      {column.links.map((link) => (
                        <motion.li key={link} variants={rise(12, 0.6)}>
                          <a href="#" className="transition-colors hover:text-gold">{link}</a>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.nav>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="mt-60 h-px bg-white/12"
              style={{ originX: 0 }}
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: 2, duration: 1.2, ease: 'easeInOut' } } }}
            />
            <motion.div
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 2.9, duration: 0.9 } } }}
              className="flex justify-between pt-28 fs-15"
            >
              <p>© 2026 BACE Delhi</p>
              <button type="button" onClick={toTop} className="cursor-pointer transition-colors hover:text-gold">
                Back to top
              </button>
            </motion.div>
          </motion.div>
        </Design>
      </footer>
    </MotionConfig>
  )
}

export default Footer
