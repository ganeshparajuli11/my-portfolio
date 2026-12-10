// Organic blob paths, generated rather than drawn, so every blob can morph
// into a sibling shape with the same number of points (GSAP tweens the `d`
// attribute number by number, which only works when the structure matches).

function rng(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

type BlobOptions = {
  seed: number
  points?: number
  variance?: number
  cx?: number
  cy?: number
  rx?: number
  ry?: number
}

/** Smooth closed path through `points` jittered points on an ellipse. */
export function blobPath({ seed, points = 7, variance = 0.22, cx = 50, cy = 50, rx = 46, ry = 46 }: BlobOptions) {
  const rand = rng(seed)
  const pts: [number, number][] = []
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2 + (rand() - 0.5) * 0.35
    const k = 1 - variance + rand() * variance
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k])
  }
  // Catmull-Rom → cubic Bézier, closed.
  const f = (n: number) => n.toFixed(2)
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % points]
    const p3 = pts[(i + 2) % points]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += `C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`
  }
  return d + 'Z'
}

/** An ellipse drawn twice around, so text on it can scroll forever. */
export function doubleEllipse(cx: number, cy: number, rx: number, ry: number) {
  const lap = `a${rx},${ry} 0 1,1 ${rx * 2},0 a${rx},${ry} 0 1,1 ${-rx * 2},0`
  return `M${cx - rx},${cy} ${lap} ${lap}`
}

/** Perimeter of an ellipse (Ramanujan), used to size ring text. */
export function ellipseLength(rx: number, ry: number) {
  const h = ((rx - ry) * (rx - ry)) / ((rx + ry) * (rx + ry))
  return Math.PI * (rx + ry) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)))
}
