import JapaDevotee from './JapaDevotee.jsx'

// Coordinates are taken from the design (a 1366px-wide frame).
const arch =
  'M96 839V572C96 540 118 522 148 516C150 486 180 465 217 465C225 440 285 415 319 399C353 415 413 440 421 465C458 465 488 486 490 516C520 522 542 540 542 572V839'

// Lobed temple arch whose gold outline draws itself in, with the devotee inside.
function ArchFrame({ active }) {
  return (
    <div className="relative aspect-[506/465] w-full">
      <svg viewBox="66 390 506 465" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <g style={{ opacity: active ? 1 : 0, transition: 'opacity 800ms ease 400ms' }}>
          <path d={`${arch}Z`} fill="#f7eee0" />
          <path d={arch} fill="none" stroke="#fcebc4" strokeWidth="16" style={{ clipPath: `path('${arch}Z')` }} />
        </g>
        <path
          d={arch}
          fill="none"
          stroke="#f1c277"
          strokeWidth="1.5"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={active ? 0 : 1}
          style={{ transition: 'stroke-dashoffset 1200ms cubic-bezier(.22,1,.36,1) 100ms' }}
        />
        <path
          d="M66 840H572M66 851H398"
          stroke="#3a1631"
          strokeWidth="2"
          style={{ opacity: active ? 0.85 : 0, transition: 'opacity 600ms ease 900ms' }}
        />
      </svg>
      <div
        className="absolute inset-x-[24%] top-[23%] bottom-[5%]"
        style={{ opacity: active ? 1 : 0, transition: 'opacity 800ms ease 700ms' }}
      >
        <JapaDevotee />
      </div>
    </div>
  )
}

export default ArchFrame
