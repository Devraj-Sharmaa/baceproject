// A simple seated devotee with a japa mala. Breathing and bead rotation are CSS animations
// (see index.css) and switch off for users who prefer reduced motion.
const beadCount = 18
const ring = Array.from({ length: beadCount }, (_, i) => {
  const angle = (i / beadCount) * Math.PI * 2
  return { x: 150 + 38 * Math.cos(angle), y: 268 + 26 * Math.sin(angle) }
})

function JapaDevotee() {
  return (
    <svg viewBox="0 0 300 375" className="h-full w-full" role="img" aria-label="A devotee chanting on japa beads">
      <defs>
        <radialGradient id="japa-glow" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#fde7b0" />
          <stop offset="100%" stopColor="#fdf4e0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="170" r="140" fill="url(#japa-glow)" />
      <ellipse cx="150" cy="330" rx="120" ry="16" fill="#f0d496" opacity="0.7" />

      <g className="bace-breathe">
        <path
          d="M80 326 C74 262 90 210 118 190 L182 190 C210 210 226 262 220 326 Z"
          fill="#f6c46f"
          stroke="#8a4b2a"
          strokeWidth="2"
        />
        <path d="M118 190 L150 244 L182 190" fill="none" stroke="#8a4b2a" strokeWidth="1.5" />
        <path d="M118 222 Q102 262 138 276" fill="none" stroke="#8a4b2a" strokeWidth="2" strokeLinecap="round" />
        <path d="M182 222 Q198 262 162 276" fill="none" stroke="#8a4b2a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="150" cy="150" r="30" fill="#f1cba3" stroke="#8a4b2a" strokeWidth="2" />
        <path d="M121 140 Q150 108 179 140 Q164 124 150 124 Q136 124 121 140Z" fill="#8a4b2a" />
        <rect x="148" y="134" width="4" height="9" rx="2" fill="#d9a33a" />
      </g>

      <g className="bace-spin" style={{ transformBox: 'view-box', transformOrigin: '150px 268px' }}>
        {ring.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4.4" fill="#8a4b2a" stroke="#f3d8a0" strokeWidth="1" />
        ))}
      </g>
    </svg>
  )
}

export default JapaDevotee
