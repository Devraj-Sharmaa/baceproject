import { useEffect, useState } from 'react'

// Two rings of 12 petals, offset by 15 degrees, as measured from the design.
const orangePetals = Array.from({ length: 12 }, (_, i) => i * 30 + 22.5)
const palePetals = Array.from({ length: 12 }, (_, i) => i * 30 + 7.5)

// Each petal shoots out from the centre of the medal, one just after another.
const burst = (on, i) => ({
  transform: on ? 'scale(1)' : 'scale(0.3)',
  opacity: on ? 1 : 0,
  transition: `transform 450ms cubic-bezier(.34,1.4,.64,1) ${i * 30}ms, opacity 300ms ease ${i * 30}ms`,
})

function useCountUp(target, start, duration = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return undefined
    let frame = 0
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / duration))
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, target, duration])

  return value
}

// Sunburst lotus medal with a white centre that holds the counting number.
// Size it with `className`; the number scales with the medal.
function LotusMedal({ value, suffix = '', grouped = false, active, className = '', style, setRef }) {
  const count = useCountUp(value, active)
  const label = (grouped ? count.toLocaleString('en-US') : String(count)) + suffix

  return (
    <div ref={setRef} className={`relative shrink-0 ${className}`} style={{ containerType: 'inline-size', ...style }}>
      <div
        className="absolute inset-0"
        style={{
          opacity: active ? 1 : 0,
          transform: active ? 'rotate(0deg) scale(1)' : 'rotate(-60deg) scale(0.35)',
          transition: 'transform 650ms cubic-bezier(.34,1.4,.64,1), opacity 350ms ease',
        }}
      >
        <svg viewBox="-80 -80 160 160" className="h-full w-full" aria-hidden="true">
          <g className="bace-medal-spin">
          {orangePetals.map((a, i) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0 -79L17 -64L13 -45H-13L-17 -64Z" fill="#f3ba6c" stroke="#e29c4a" strokeWidth="1" strokeLinejoin="round" style={burst(active, i)} />
            </g>
          ))}
          {palePetals.map((a, i) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0 -72Q13 -65 16 -50L0 -44L-16 -50Q-13 -65 0 -72Z" fill="#fbe3bd" stroke="#e29c4a" strokeWidth="1" strokeLinejoin="round" style={burst(active, i)} />
            </g>
          ))}
          </g>
          <circle r="54" fill="#fff" stroke="#d65a3f" strokeWidth="1.2" />
        </svg>
      </div>
      <span
        className="absolute inset-0 grid place-items-center font-hand leading-none whitespace-nowrap text-[#2b171f]"
        style={{
          fontSize: '17.5cqw',
          opacity: active ? 1 : 0,
          transform: active ? 'scale(1)' : 'scale(0.6)',
          transition: 'opacity 400ms ease 200ms, transform 500ms cubic-bezier(.34,1.4,.64,1) 200ms',
        }}
      >
        {label}
      </span>
    </div>
  )
}

export default LotusMedal
