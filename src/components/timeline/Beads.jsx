// The japa string: a thin guide line that runs slightly ahead, with beads popping in behind it.
function Beads({ path, reached, radius }) {
  return (
    <>
      <path
        d={path.d}
        fill="none"
        stroke="#d9913f"
        strokeWidth="1.5"
        strokeDasharray={path.length}
        strokeDashoffset={Math.max(0, path.length - (reached > 0 ? reached + 70 : 0))}
      />
      {path.beads.map((bead, i) => (
        <circle
          key={i}
          cx={bead.x}
          cy={bead.y}
          r={radius}
          fill="#b4531f"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            transform: bead.s <= reached ? 'scale(1)' : 'scale(0)',
            transition: 'transform 250ms cubic-bezier(.22,1,.36,1)',
          }}
        />
      ))}
    </>
  )
}

export default Beads
