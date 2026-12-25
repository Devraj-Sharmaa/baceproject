import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { FaFacebookF } from 'react-icons/fa'
import { FiMenu, FiPhone, FiX } from 'react-icons/fi'
import Logo from './Logo.jsx'

const links = [
  'Home',
  'About',
  'Courses',
  'Hostel and centres',
  'College programs',
  'Festivals',
  'Donate',
]

function Header() {
  const [open, setOpen] = useState(false)
  const active = 'Home'

  return (
    <MotionConfig reducedMotion="user">
    <motion.header
      initial={{ y: -160, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.8, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative z-20 bg-plum text-white"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 xl:px-28">
        {/* 96px is the height of the header: the gold edge starts where the shield leaves it */}
        <Logo outlineFrom={96} className="absolute top-0 left-4 z-10 w-22 sm:left-8 lg:w-24 xl:left-28 xl:w-[116px]" />

        <div className="ml-24 flex h-10 items-center justify-between border-b border-white/15 text-sm lg:ml-28 xl:ml-36">
          <a href="tel:+919266877256" className="flex items-center gap-2 hover:text-gold">
            <FiPhone className="text-gold" aria-hidden="true" />
            +91 92668 77256
          </a>
          <a href="#" aria-label="Facebook" className="hover:text-gold">
            <FaFacebookF />
          </a>
        </div>

        <div className="ml-24 flex h-14 items-center justify-end gap-4 lg:ml-0 lg:justify-between">
          {/* holds the logo's place, so logo, links and button are spaced evenly */}
          <span className="hidden w-24 shrink-0 lg:block xl:w-[116px]" aria-hidden="true" />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5 text-[15px] xl:gap-9">
              {links.map((link) => (
                <li key={link} className="relative">
                  <a
                    href="#"
                    aria-current={link === active ? 'page' : undefined}
                    className={`whitespace-nowrap hover:text-gold ${link === active ? 'text-gold' : ''}`}
                  >
                    {link}
                  </a>
                  {link === active && (
                    <span className="absolute -bottom-3 left-1/2 h-2.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#"
            className="rounded-full bg-gold px-5 py-2 text-[15px] font-medium whitespace-nowrap text-plum transition hover:brightness-105"
          >
            Visit a Centre
          </a>

          <button
            type="button"
            className="text-2xl lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {open && (
          <nav aria-label="Mobile" className="pt-10 pb-4 lg:hidden">
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className={link === active ? 'text-gold' : 'hover:text-gold'}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </motion.header>
    </MotionConfig>
  )
}

export default Header
