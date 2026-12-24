const STEPS = 48

function bezierPoint(p0, p1, p2, p3, t) {
  const u = 1 - t
  const a = u * u * u
  const b = 3 * u * u * t
  const c = 3 * u * t * t
  const d = t * t * t
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  }
}

// Smooth curve (Catmull-Rom) through measured points, used by the stacked layout.
// `knots` holds the distance at which each point is reached.
export function buildBeadPath(points, spacing) {
  const beads = []
  const knots = [0]
  let total = 0
  let nextBead = 0
  let prev = points[0]
  let d = `M${prev.x} ${prev.y}`

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }
    d += ` C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`

    for (let k = 1; k <= STEPS; k++) {
      const point = bezierPoint(p1, c1, c2, p2, k / STEPS)
      const length = Math.hypot(point.x - prev.x, point.y - prev.y)
      while (nextBead <= total + length) {
        const t = (nextBead - total) / (length || 1)
        beads.push({ x: prev.x + (point.x - prev.x) * t, y: prev.y + (point.y - prev.y) * t, s: nextBead })
        nextBead += spacing
      }
      total += length
      prev = point
    }
    knots.push(total)
  }

  return { d, beads, knots, length: total }
}

// Exact circular arc, used by the desktop layout. It bulges to the right from
// (startX, 0) to (startX, height); `lengthAt` gives the distance to a point on it.
export function buildArcPath({ cx, cy, r, startX, height, spacing }) {
  const half = Math.atan2(cy, startX - cx)
  const length = 2 * half * r
  const beads = []
  for (let s = 0; s <= length; s += spacing) {
    const angle = -half + s / r
    beads.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), s })
  }
  return {
    d: `M${startX} 0A${r} ${r} 0 0 1 ${startX} ${height}`,
    beads,
    length,
    lengthAt: (x, y) => (Math.atan2(y - cy, x - cx) + half) * r,
  }
}
