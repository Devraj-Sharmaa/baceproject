import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import useGrowingProgress from '../../hooks/useGrowingProgress.js'
import useInView from '../../hooks/useInView.js'
import ArchFrame from './ArchFrame.jsx'
import Beads from './Beads.jsx'
import { buildBeadPath } from './buildPath.js'
import { introLines, milestones } from './data.js'
import LotusMedal from './LotusMedal.jsx'
import RevealHeading from './RevealHeading.jsx'
import { reveal } from './reveal.js'

// Tablet and mobile layout: intro and arch first, then the timeline.
// The two middle rows are pushed right so the beads keep the design's wide curve.
const arcOffset = 'ml-5 sm:ml-12'

function TimelineStacked() {
  const [sectionRef, sectionIn] = useInView({ threshold: 0.05 })
  const [listRef, listIn] = useInView({ threshold: 0.2 })
  const [archRef, archIn] = useInView({ threshold: 0.2 })
  const containerRef = useRef(null)
  const medalEls = useRef([])
  const [geom, setGeom] = useState(null)
  const drawn = useGrowingProgress(listIn ? 1 : 0, listIn)

  const setMedal = useCallback((index, el) => {
    medalEls.current[index] = el
  }, [])

  // Measure where each medal sits so the beads can run through their centres.
  useEffect(() => {
    const el = containerRef.current
    const observer = new ResizeObserver(() => {
      const box = el.getBoundingClientRect()
      const centers = medalEls.current.filter(Boolean).map((m) => {
        const r = m.getBoundingClientRect()
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, r: r.width / 2 }
      })
      if (centers.length === milestones.length) setGeom({ w: box.width, h: box.height, centers })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const path = useMemo(() => {
    if (!geom) return null
    const { centers } = geom
    const first = centers[0]
    const last = centers[centers.length - 1]
    const bend = (centers[1].x - first.x) * 0.9
    return buildBeadPath(
      [
        { x: first.x - bend, y: first.y - first.r * 2 },
        ...centers,
        { x: last.x - bend, y: last.y + last.r * 2 },
      ],
      8,
    )
  }, [geom])

  const reached = path ? drawn * path.length : 0

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[linear-gradient(90deg,#fdf1d6_0%,#fffdf8_100%)] px-5 py-14 sm:px-10">
      <div className="mx-auto max-w-2xl">
        <RevealHeading active={sectionIn} className="font-hand text-[clamp(30px,9vw,46px)] leading-tight text-[#2b171f]" />
        <p className="mt-5 max-w-md text-[15px] leading-7" style={reveal(sectionIn, 350)}>
          {introLines.join(' ')}
        </p>
        <a
          href="#"
          className="mt-6 inline-flex rounded-full bg-plum px-6 py-3 text-sm font-medium text-white"
          style={reveal(sectionIn, 500, 16)}
        >
          See All Centres
        </a>
        <div ref={archRef} className="mx-auto mt-10 max-w-[506px]">
          <ArchFrame active={archIn} />
        </div>

        <div
          ref={(el) => {
            containerRef.current = el
            listRef.current = el
          }}
          className="relative mt-6 py-16"
        >
          {path && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              viewBox={`0 0 ${geom.w} ${geom.h}`}
            >
              <Beads path={path} reached={reached} radius={3.8} />
            </svg>
          )}
          <ol className="relative flex flex-col gap-16">
            {milestones.map((item, i) => {
              const active = Boolean(path) && reached >= path.knots[i + 1] - 4
              return (
                <li
                  key={item.title}
                  className={`grid grid-cols-[104px_1fr] items-center gap-x-3 sm:grid-cols-[130px_1fr] sm:gap-x-6 ${i === 1 || i === 2 ? arcOffset : ''}`}
                >
                  <LotusMedal
                    {...item}
                    active={active}
                    className="h-[104px] w-[104px] sm:h-[130px] sm:w-[130px]"
                    setRef={(el) => setMedal(i, el)}
                  />
                  <div
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active ? 'translateX(0)' : 'translateX(-20px)',
                      transition: 'opacity 500ms ease 150ms, transform 500ms cubic-bezier(.22,1,.36,1) 150ms',
                    }}
                  >
                    <h3 className="text-lg font-semibold text-[#2b171f] sm:text-[21px]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-[22px] sm:text-[15px]">{item.lines.join(' ')}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default TimelineStacked
