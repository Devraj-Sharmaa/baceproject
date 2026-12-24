import { useEffect, useRef, useState } from 'react'
import useGrowingProgress from '../../hooks/useGrowingProgress.js'
import useInView from '../../hooks/useInView.js'
import useScrollProgress from '../../hooks/useScrollProgress.js'
import ArchFrame from './ArchFrame.jsx'
import Beads from './Beads.jsx'
import { buildArcPath } from './buildPath.js'
import { introLines, milestones } from './data.js'
import LotusMedal from './LotusMedal.jsx'
import RevealHeading from './RevealHeading.jsx'
import { reveal } from './reveal.js'

// Desktop layout: everything is placed in the design's own coordinates and the
// whole stage is scaled to the window, so proportions match at any width.
const WIDTH = 1366
const HEIGHT = 917
const MAX_SCALE = 1440 / WIDTH
const CIRCLE = { cx: 239, cy: 459, r: 544 }

// Medal centres; all four sit on the circle above. `textX` is where the copy starts.
const spots = [
  { x: 667, y: 123, textX: 771 },
  { x: 769, y: 340, textX: 873 },
  { x: 769, y: 579, textX: 873 },
  { x: 667, y: 796, textX: 771 },
]

const path = buildArcPath({ ...CIRCLE, startX: 530, height: HEIGHT, spacing: 9.8 })
const knots = spots.map((spot) => path.lengthAt(spot.x, spot.y))

function TimelineStage() {
  const frameRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [sectionRef, sectionIn] = useInView({ threshold: 0.15 })
  const [archRef, archIn] = useInView({ threshold: 0.2 })
  const drawn = useGrowingProgress(useScrollProgress(frameRef), sectionIn)
  const reached = drawn * path.length

  useEffect(() => {
    const el = frameRef.current
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / WIDTH))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="overflow-hidden bg-white">
      <div ref={frameRef} className="relative mx-auto w-full" style={{ maxWidth: WIDTH * MAX_SCALE, height: HEIGHT * scale }}>
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
        >
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <radialGradient id="growth-cream" gradientUnits="userSpaceOnUse" cx="160" cy="470" r="640">
                <stop offset="0%" stopColor="#fcefca" />
                <stop offset="100%" stopColor="#fff1e1" />
              </radialGradient>
            </defs>
            <g
              fill="url(#growth-cream)"
              style={{
                opacity: sectionIn ? 1 : 0,
                transform: sectionIn ? 'none' : 'translateX(-60px)',
                transition: 'opacity 1400ms ease, transform 1400ms ease',
              }}
            >
              <rect x="-2000" y="0" width="2240" height={HEIGHT} />
              <circle cx={CIRCLE.cx} cy={CIRCLE.cy} r={CIRCLE.r} />
            </g>
            <Beads path={path} reached={reached} radius={4.8} />
          </svg>

          <RevealHeading
            active={sectionIn}
            className="absolute top-[88px] left-[106px] font-hand text-[48px] leading-[56px] whitespace-nowrap text-[#2b171f]"
          />
          <p className="absolute top-[216px] left-[106px] text-[15.5px] leading-[24.5px] whitespace-nowrap" style={reveal(sectionIn, 550)}>
            {introLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </p>
          <a
            href="#"
            className="absolute top-[311px] left-[106px] grid h-11 w-[138px] place-items-center rounded-full bg-plum text-sm font-medium text-white transition hover:bg-plum/90"
            style={reveal(sectionIn, 700, 16)}
          >
            See All Centres
          </a>
          <div ref={archRef} className="absolute top-[390px] left-[66px] w-[506px]">
            <ArchFrame active={archIn} />
          </div>

          <ol>
            {milestones.map((item, i) => {
              const { x, y, textX } = spots[i]
              const active = reached >= knots[i] - 6
              return (
                <li key={item.title}>
                  <LotusMedal
                    {...item}
                    active={active}
                    className="h-40 w-40"
                    style={{ position: 'absolute', left: x - 80, top: y - 80 }}
                  />
                  <div
                    className="absolute whitespace-nowrap"
                    style={{
                      left: textX,
                      top: y - 39,
                      opacity: active ? 1 : 0,
                      transform: active ? 'translateX(0)' : 'translateX(-20px)',
                      transition: 'opacity 500ms ease 200ms, transform 500ms ease 200ms',
                    }}
                  >
                    <h3 className="text-[20.6px] leading-[30px] font-semibold text-[#2b171f]">{item.title}</h3>
                    <p className="mt-[3px] text-[14.4px] leading-[22px]">
                      {item.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </p>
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

export default TimelineStage
