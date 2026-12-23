export function pick(venue, surface, loop, metres) {
  return venue.choices[surface][loop][metres].map(i => venue.ways[i])
}

// The export runs backwards. Find the sample bracketing b on the start side.
function bracket(list, stride, b) {
  let lo = 1, hi = list.length / stride - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (list[mid * stride] < b) lo = mid + 1
    else hi = mid
  }
  const i = lo * stride
  return [i, (list[i] - b) / (list[i] - list[i - stride])]
}

export function at(way, metres, run) {
  const p = way.path
  const [i, t] = bracket(p, 3, metres - run)
  const dx = p[i - 2] - p[i + 1], dz = p[i - 1] - p[i + 2]
  return { x: p[i + 1] + dx * t, z: p[i + 2] + dz * t, heading: Math.atan2(dz, dx) }
}

export function nearest(way, metres, x, z, previous = metres) {
  const p = way.path
  let best = Infinity, run = metres
  for (let i = 0; i + 3 < p.length && p[i] < metres; i += 3) {
    const dx = p[i + 4] - p[i + 1], dz = p[i + 5] - p[i + 2]
    const u = x - p[i + 1], v = z - p[i + 2], span = p[i + 3] - p[i]
    const t = Math.max(0, Math.min(1, (metres - p[i]) / span, (u * dx + v * dz) / (dx * dx + dz * dz || 1)))
    const d = (u - t * dx) ** 2 + (v - t * dz) ** 2
    const candidate = metres - (p[i] + t * span)
    if (d < best - 1e-8 || (Math.abs(d - best) < 1e-8 && Math.abs(candidate - previous) < Math.abs(run - previous))) {
      best = d
      run = candidate
    }
  }
  return run
}

export function strands({ lap }, metres) {
  const pieces = []
  for (let lane = 0; lane * lap < metres; lane++) {
    pieces.unshift({ from: Math.max(0, metres - (lane + 1) * lap), to: metres - lane * lap, lane })
  }
  return pieces
}

export function race(venue, way, metres, data) {
  const point = run => {
    const { x, z } = at(way, metres, run)
    return { x, z }
  }
  const cut = (list, fields) => list.filter(([b]) => b < metres).reverse().map(([a, b, ...rest]) => ({
    from: Math.max(0, metres - b), to: metres - a, ...fields(...rest)
  }))
  const sections = cut(way.sections, name => ({ name, corner: Number(name.match(/^turn_(\d+)$/)?.[1] || 0) }))
  const slopes = cut(way.slopes, (avg, max) => ({ avg, max }))
  const middle = metres * data.middle, final = metres * data.final
  const phases = [
    { from: 0, to: middle, key: 'opening' },
    { from: middle, to: final, key: 'middle' },
    { from: final, to: metres, key: 'final' }
  ]

  const h = way.heights
  let heights = null, highest = 0, lowest = 0, up = 0, down = 0
  if (h) {
    const [i, t] = bracket(h, 2, metres)
    let last = h[i + 1] + t * (h[i - 1] - h[i + 1])
    highest = lowest = last
    heights = [[0, last]]
    for (let j = i - 2; j >= 0; j -= 2) {
      const next = h[j + 1]
      heights.push([metres - h[j], next])
      highest = Math.max(highest, next)
      lowest = Math.min(lowest, next)
      up += Math.max(0, next - last)
      down += Math.max(0, last - next)
      last = next
    }
  }
  return {
    metres, start: point(0), finish: point(metres), sections, slopes, heights, phases,
    passes: strands(way, metres).length - 1,
    finalStraight: Math.min(metres, way.sections[0][1]),
    corners: sections.filter(s => s.corner).length, highest, lowest, up, down
  }
}
