<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useData } from 'vitepress'
import data from './courses.json'
import { at, nearest, pick, race, strands } from './course.js'
import { zh, en } from './text.js'

const { lang } = useData()
const locale = computed(() => lang.value.startsWith('en') ? 'en' : 'zh')
const t = computed(() => locale.value === 'en' ? en : zh)
const { min, max, step, venues } = data
const surfaces = ['turf', 'dirt', 'synthetic']
const loops = ['auto', 'inner', 'middle', 'outer']
const defaults = { venue: 'nakayama', surface: 'turf', loop: 'auto', m: 2500 }
const choice = ref(defaults)
const query = ref(''), selected = ref(0), cursor = ref(null)
const byId = id => venues.find(v => v.id === id)
const venue = computed(() => byId(choice.value.venue))
const courses = computed(() => venue.value.choices[choice.value.surface])
// Longchamp has three courses of one surface, the others two at most.
const loopName = key => (courses.value.middle && t.value.three[key]) || t.value[key]
const distance = computed(() => choice.value.m)
const official = computed(() => venue.value.official[choice.value.surface]?.[choice.value.loop] ?? [])
const ways = computed(() => pick(venue.value, choice.value.surface, choice.value.loop, distance.value)
  .sort((a, b) => loops.indexOf(a.loop) - loops.indexOf(b.loop)))
const way = computed(() => ways.value[selected.value])
const track = computed(() => race(venue.value, way.value, distance.value, data))
const races = computed(() => data.races.map(r => ({
  title: r[locale.value] + ' · ' + byId(r.venue)[locale.value] + ' ' + r.metres,
  settings: { venue: r.venue, surface: r.surface, loop: r.loop ?? 'auto', m: r.metres }
})))
const custom = n => n >= min && n <= max && (n - min) % step === 0
const matches = (a, b) => Object.keys(defaults).every(k => a[k] === b[k])

function change(patch) {
  const next = { ...choice.value, ...patch }
  const options = byId(next.venue).choices[next.surface]
  if (!options[next.loop]) next.loop = 'auto'
  if (!options[next.loop][next.m]?.length) {
    next.m = Math.max(min, Math.min(max, min + Math.round((next.m - min) / step) * step))
  }
  const entry = races.value.find(r => r.title === query.value)
  if (!entry || !matches(next, entry.settings)) query.value = ''
  choice.value = next
  selected.value = 0
  cursor.value = null
}

function search(event) {
  query.value = event.target.value
  const entry = races.value.find(r => r.title === query.value)
  if (entry) change(entry.settings)
}

function numberInput({ target }) {
  if (custom(target.valueAsNumber)) change({ m: target.valueAsNumber })
  target.value = distance.value
}

const width = ref(900), root = ref()
let cleanup
onMounted(() => {
  const url = new URL(window.location.href)
  const { venue, surface, loop, m } = Object.fromEntries(url.searchParams)
  if (surfaces.includes(surface) && loops.includes(loop) && /^\d+$/.test(m) &&
      byId(venue)?.choices[surface][loop]?.[m]?.length) {
    change({ venue, surface, loop, m: Number(m) })
  }
  watch(choice, value => {
    for (const [key, val] of Object.entries(value)) url.searchParams.set(key, val)
    window.history.replaceState(window.history.state, '', url)
  }, { immediate: true })
  width.value = root.value.clientWidth
  const observer = new ResizeObserver(([entry]) => { width.value = entry.contentRect.width })
  observer.observe(root.value)
  const escape = event => { if (event.key === 'Escape') cursor.value = null }
  window.addEventListener('keydown', escape)
  cleanup = () => {
    observer.disconnect()
    window.removeEventListener('keydown', escape)
  }
})
onBeforeUnmount(() => cleanup())

const fmt = n => Number(n.toFixed(1))
const heightText = n => Number(n.toFixed(2)) + ' m'
const sectionName = s => s.corner ? t.value.turn(s.corner) : t.value[s.name] ?? t.value.home
const slopeText = s => s ? (s.avg > 0 ? t.value.uphill : t.value.downhill) + ' ' + Math.abs(s.max).toFixed(1) + '%' : t.value.level
const overlaps = (parts, s) => parts.filter(p => p.to > s.from && p.from < s.to)
const facts = computed(() => {
  const r = track.value, l = t.value
  return [r.finalStraight < r.metres && l.lap + ' ' + way.value.lap + ' m', r.passes && l.passes(r.passes), l.corners + ' ' + r.corners,
    l.final_straight + ' ' + fmt(r.finalStraight) + ' m', r.heights && l.highest + ' ' + heightText(r.highest),
    r.heights && l.lowest + ' ' + heightText(r.lowest), official.value.includes(r.metres) ? l.yes : l.no].filter(Boolean)
})

// A chute is only laid out for a race that starts on it, a hidden loop for one that runs on it.
const lines = computed(() => venue.value.lines.map(l => ({ ...l, used: way.value.lines.includes(l.id) }))
  .filter(l => l.closed && !l.hidden || l.used).sort((a, b) => a.used - b.used))

const map = computed(() => {
  const w = width.value
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity
  for (const { path, width } of lines.value) {
    for (let i = 0; i < path.length; i += 2) {
      x0 = Math.min(x0, path[i] - width / 2)
      x1 = Math.max(x1, path[i] + width / 2)
      z0 = Math.min(z0, path[i + 1] - width / 2)
      z1 = Math.max(z1, path[i + 1] + width / 2)
    }
  }
  const dx = x1 - x0, dz = z1 - z0, margin = 30 + track.value.passes * 5
  const scale = Math.min((w - 2 * margin) / dx, (490 - 2 * margin) / dz)
  const h = Math.min(490, Math.ceil(dz * scale + 2 * margin))
  const tx = (w - dx * scale) / 2 - x0 * scale, ty = (h - dz * scale) / 2 - z0 * scale
  return { h, scale, tx, ty, bar: Math.max(7, lines.value.find(l => l.closed && l.used).width * scale / 2 + 2),
    lines: lines.value.map(l => ({ ...l, d: 'M' + l.path.join(' ') + (l.closed ? 'Z' : '') })) }
})

function position(run) {
  const { scale, tx, ty } = map.value
  const { x, z, heading } = at(way.value, distance.value, run)
  const b = distance.value - run, lap = way.value.lap
  const lane = Math.floor(b / lap)
  const f = Math.min(1, (b - lane * lap) * scale / 24)
  const offset = lane && (lane - 1 + f * f * (3 - 2 * f)) * (venue.value.left ? 5 : -5)
  const px = tx + x * scale - offset * Math.sin(heading)
  const py = ty + z * scale + offset * Math.cos(heading)
  return { x: px, y: py, heading }
}

const route = computed(() => {
  const m = distance.value, points = new Set([0, m]), arrows = []
  const { path } = way.value
  for (let i = 0; i < path.length && path[i] < m; i += 3) points.add(m - path[i])
  for (const p of track.value.phases) points.add(p.from)
  for (const s of strands(way.value, m)) {
    points.add(s.to)
    for (let i = 1; s.lane && i <= 8; i++) points.add(Math.max(s.from, s.to - i * 3 / map.value.scale))
  }
  const samples = [...points].sort((a, b) => a - b).map(r => ({ r, ...position(r) }))
  const parts = track.value.phases.map(p => ({
    key: p.key, points: samples.filter(s => s.r >= p.from && s.r <= p.to).map(s => s.x + ',' + s.y).join(' ')
  }))
  const hit = { path: samples.slice().reverse().flatMap(s => [m - s.r, s.x, s.y]) }
  for (let r = 150; r < m - 30; r += 300) {
    const { x, z, heading } = at(hit, m, r)
    arrows.push(`translate(${x} ${z}) rotate(${heading * 180 / Math.PI})`)
  }
  const start = samples[0], finish = samples.at(-1)
  const side = start.y > finish.y ? 1 : -1
  const labelY = y => Math.min(map.value.h - 6, Math.max(14, y + 4))
  start.label = labelY(start.y + side * 17)
  finish.label = labelY(finish.y - side * (map.value.bar + 12))
  finish.transform = `translate(${finish.x} ${finish.y}) rotate(${finish.heading * 180 / Math.PI})`
  return { parts, arrows, hit, start, finish }
})
const labelX = x => Math.max(26, Math.min(width.value - 26, x))

const axis = computed(() => {
  const m = distance.value, r = track.value
  const span = width.value - 78, x = run => 62 + run / m * span
  const gap = [200, 500, 1000, 2000, 5000].find(n => n * span / m >= 54)
  const ticks = [0]
  for (let n = gap; n < m - 72 * m / span; n += gap) ticks.push(n)
  ticks.push(m)
  const top = r.heights ? 144 : 48
  const range = r.highest - r.lowest || 1
  const y = h => 112 - (h - r.lowest) / range * 96
  const unit = [0.1, 0.2, 0.5, 1, 2, 5].find(n => range / n <= 4)
  const grid = []
  for (let n = Math.ceil(r.lowest / unit); n * unit <= r.highest; n++) grid.push({ h: n * unit, y: y(n * unit) })
  const profile = r.heights?.map(([run, h]) => x(run) + ',' + y(h)).join(' ')
  return { x, span, ticks, top, grid, profile, height: top + 100 }
})

const strips = computed(() => {
  const { x } = axis.value, r = track.value, l = t.value
  function segments(parts, labels) {
    return parts.map(p => {
      const w = Math.max(0, x(p.to) - x(p.from) - 2)
      const fits = text => [...text].reduce((sum, c) => sum + (c > '\u007f' ? 13 : 7.5), 4) <= w
      return { x: x(p.from) + 1, w, label: labels(p).find(fits), key: p.key, corner: p.corner, end: p.name === 'final_straight' }
    })
  }
  return [
    { name: l.leg, parts: segments(r.phases, p => [l[p.key]]) },
    { name: l.section, parts: segments(r.sections, s => s.corner ? [l.turn(s.corner), l.short(s.corner)] : [sectionName(s), l.straight]) },
    { name: l.slope, parts: segments(r.slopes, s => {
      const arrow = s.avg > 0 ? '▲' : '▼', grade = Math.abs(s.max).toFixed(1)
      return [arrow + ' ' + grade + '%', arrow + grade, arrow]
    }) }
  ]
})

const marker = computed(() => {
  const run = cursor.value, r = track.value, x = axis.value.x(run)
  const here = parts => parts.find(p => run >= p.from && (run < p.to || p.to === r.metres))
  return { x, point: at(route.value.hit, r.metres, run), left: Math.max(0, Math.min(width.value - 222, x - 111)) + 'px',
    run: Math.round(run), leftMetres: r.metres - Math.round(run),
    info: [sectionName(here(r.sections)), t.value[here(r.phases).key], slopeText(here(r.slopes))].join(' · ') }
})

function pointAt(event, onMap) {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left, y = event.clientY - rect.top, m = distance.value
  const run = onMap ? nearest(route.value.hit, m, x, y, cursor.value ?? m) : (x - 62) / axis.value.span * m
  cursor.value = Math.max(0, Math.min(m, run))
}

function leave(event) {
  if (event.pointerType !== 'touch') cursor.value = null
}

function keydown(event) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  const delta = (event.shiftKey ? 100 : 10) * (event.key === 'ArrowLeft' ? -1 : 1)
  cursor.value = Math.max(0, Math.min(distance.value, (cursor.value ?? 0) + delta))
}
</script>

<template>
  <div ref="root" class="preview">
    <div class="row controls">
      <label>{{ t.race }}
        <input type="text" list="course-races" :placeholder="t.placeholder" :value="query" @input="search">
        <datalist id="course-races">
          <option v-for="r in races" :key="r.title" :value="r.title" />
        </datalist>
      </label>
      <label>{{ t.venue }}
        <select :value="choice.venue" @change="change({ venue: $event.target.value })">
          <option v-for="v in venues" :key="v.id" :value="v.id" :selected="v.id === choice.venue">{{ v[locale] }}</option>
        </select>
      </label>
      <div v-for="field in (courses.inner ? ['surface', 'loop'] : ['surface'])" :key="field">
        {{ field === 'surface' ? t.surface : t.course }}
        <div class="group" role="group" :aria-label="field === 'surface' ? t.surface : t.course">
          <button v-for="key in (field === 'surface' ? surfaces : loops.filter(l => courses[l]))" :key="key"
            :aria-pressed="choice[field] === key" @click="change({ [field]: key })">{{ field === 'surface' ? t[key] : loopName(key) }}</button>
        </div>
      </div>
    </div>
    <div class="row distance">
      <label for="course-distance">{{ t.distance }}</label>
      <input id="course-distance" type="range" :min="min" :max="max" :step="step" :value="distance"
        @input="change({ m: $event.target.valueAsNumber })">
      <input type="number" :min="min" :max="max" :step="step" :aria-label="t.distance" :value="distance" @change="numberInput">
      m
    </div>
    <div v-if="official.length" class="row starts">
      {{ t.official }}
      <button v-for="n in official" :key="n" :aria-pressed="distance === n" @click="change({ m: n })">{{ n }}</button>
    </div>
    <div v-if="ways.length > 1" class="row">
      {{ t.both }}
      <div class="group">
        <button v-for="(option, i) in ways" :key="option.id" :aria-pressed="selected === i"
          @click="selected = i; cursor = null">{{ loopName(option.loop) }}</button>
      </div>
    </div>

    <div class="map">
      <div class="row legend">
        <span v-for="p in track.phases" :key="p.key"><i :class="p.key"></i>{{ t[p.key] }}</span>
      </div>
      <svg width="100%" :height="map.h" :viewBox="`0 0 ${width} ${map.h}`" text-anchor="middle" @pointermove="pointAt($event, true)"
        @pointerdown="pointAt($event, true)" @pointerleave="leave" @pointercancel="cursor = null">
        <g fill="none" stroke-linejoin="round" stroke-linecap="round"
          :transform="`translate(${map.tx} ${map.ty}) scale(${map.scale})`">
          <path v-for="line in map.lines" :key="line.id" :d="line.d" :stroke-width="line.width"
            :stroke="'var(--' + (line.used ? choice.surface : line.surface) + ')'" :opacity="line.used ? 1 : 0.45" />
        </g>
        <g fill="none" stroke-linejoin="round">
          <polyline v-for="p in route.parts" :key="p.key" :points="p.points" stroke="var(--vp-c-bg)" stroke-width="5" />
          <polyline v-for="p in route.parts" :key="p.key" :points="p.points" :class="p.key" stroke="var(--phase)" stroke-width="3.5" />
        </g>
        <path v-for="(a, i) in route.arrows" :key="i" :transform="a" d="M-4 -4L5 0L-4 4Z"
          fill="var(--vp-c-bg)" stroke="var(--vp-c-text-2)" stroke-width=".8" />
        <path :transform="route.finish.transform" :d="`M0 ${-map.bar}V${map.bar}`" stroke="var(--vp-c-text-1)" stroke-width="3" />
        <circle :cx="route.start.x" :cy="route.start.y" r="6" fill="var(--opening)" stroke="var(--vp-c-bg)" stroke-width="2" />
        <g class="labels">
          <text :x="labelX(route.start.x)" :y="route.start.label">{{ t.start }}</text>
          <text :x="labelX(route.finish.x)" :y="route.finish.label">{{ t.finish }}</text>
        </g>
        <circle v-if="cursor !== null" :cx="marker.point.x" :cy="marker.point.z" r="5"
          fill="var(--vp-c-text-1)" stroke="var(--vp-c-bg)" stroke-width="2" />
      </svg>
    </div>

    <div class="row facts"><span v-for="fact in facts" :key="fact">{{ fact }}</span></div>
    <div class="chart" tabindex="0" role="slider" :aria-label="t.run" :aria-valuemax="distance"
      :aria-valuenow="Math.round(cursor ?? 0)" :aria-valuetext="cursor === null ? undefined : marker.run + ' m · ' + marker.info"
      @focus="cursor = cursor ?? 0" @blur="cursor = null" @keydown="keydown"
      @pointerdown="pointAt($event, false)" @pointermove="pointAt($event, false)" @pointerleave="leave" @pointercancel="cursor = null">
      <svg width="100%" :height="axis.height" :viewBox="`0 0 ${width} ${axis.height}`" text-anchor="middle">
        <template v-if="track.heights">
          <g v-for="g in axis.grid" :key="g.y">
            <line x1="62" :x2="width - 16" :y1="g.y" :y2="g.y" stroke="var(--vp-c-divider)" />
            <text x="55" :y="g.y + 4" text-anchor="end">{{ heightText(g.h) }}</text>
          </g>
          <svg v-for="p in track.phases" :key="p.key" :x="axis.x(p.from)" :width="axis.x(p.to) - axis.x(p.from)"
            :class="p.key" height="120" overflow="hidden">
            <g :transform="'translate(' + -axis.x(p.from) + ' 0)'">
              <polygon :points="`62,112 ${axis.profile} ${width - 16},112`" fill="var(--phase)" opacity=".12" />
              <polyline :points="axis.profile" fill="none" stroke="var(--phase)" stroke-width="2" stroke-linejoin="round" />
            </g>
          </svg>
        </template>
        <text v-else x="0" y="19" text-anchor="start">{{ t.flat }}</text>
        <text v-if="track.heights" x="0" y="133" text-anchor="start">{{ t.height }}</text>
        <text :x="axis.x(distance * .6)" :y="axis.top - 8">{{ t.last }}</text>
        <g v-for="(strip, i) in strips" :key="strip.name" :transform="`translate(0 ${axis.top + i * 26})`">
          <text x="0" y="16" text-anchor="start">{{ strip.name }}</text>
          <rect v-if="i === 2" x="62" :width="axis.span" height="23" fill="var(--vp-c-bg-soft)" />
          <g v-for="p in strip.parts" :key="p.x" :class="p.key">
            <rect :x="p.x" :width="p.w" height="23" :fill="p.key ? 'var(--phase)' : 'var(--vp-c-text-2)'"
              :fill-opacity="p.corner || i === 2 ? .21 : p.key ? .17 : .09" :stroke="p.end ? 'var(--vp-c-text-2)' : 'none'" />
            <text :x="p.x + p.w / 2" y="16">{{ p.label }}</text>
          </g>
        </g>
        <path :d="`M${axis.x(distance * .6)} ${axis.top - 4}v11`" stroke="var(--vp-c-text-1)" stroke-width="2" />
        <text v-for="n in axis.ticks" :key="n" :x="axis.x(n)" :y="axis.height - 6"
          :text-anchor="n === distance ? 'end' : 'middle'">{{ n }} m</text>
        <line v-if="cursor !== null" :x1="marker.x" :x2="marker.x" y1="0" :y2="axis.height - 22" stroke="var(--vp-c-text-1)" />
      </svg>
      <div v-if="cursor !== null" class="tip" :style="{ left: marker.left }">
        <strong>{{ t.run }} {{ marker.run }} m · {{ t.left }} {{ marker.leftMetres }} m</strong>
        <div>{{ marker.info }}</div>
      </div>
    </div>

    <details>
      <summary>{{ t.sections }}</summary>
      <table>
        <thead><tr><th>{{ t.section }}</th><th>{{ t.run }}</th><th>{{ t.length }}</th><th>{{ t.leg }}</th><th>{{ t.slope }}</th></tr></thead>
        <tbody>
          <tr v-for="s in track.sections" :key="s.from">
            <td>{{ sectionName(s) }}</td><td>{{ fmt(s.from) }}–{{ fmt(s.to) }} m</td><td>{{ fmt(s.to - s.from) }} m</td>
            <td :data-name="t.leg">{{ overlaps(track.phases, s).map(p => t[p.key]).join(' · ') }}</td>
            <td :data-name="t.slope">{{ overlaps(track.slopes, s).map(slopeText).join(' · ') || t.level }}</td>
          </tr>
        </tbody>
      </table>
    </details>
    <small>{{ t.credit }}<a href="https://www.openstreetmap.org/copyright">{{ t.source }}</a>{{ t.note }}</small>
  </div>
</template>

<style scoped>
:global(.course-page .content-container) { max-width: 1200px; }
.preview {
  --opening: #257de0; --middle: #b87400; --final: #d4356f;
  --turf: #dcecdc; --dirt: #efe2cf; --synthetic: #dde3ee;
  color: var(--vp-c-text-2);
  font: inherit;
  font-size: 14px;
  line-height: 1.55;
  font-variant-numeric: tabular-nums;
  min-width: 0;
}
html.dark .preview {
  --opening: #338ced; --middle: #d28e05; --final: #e24d8b;
  --turf: #26382a; --dirt: #3a3226; --synthetic: #2a3140;
}
.opening { --phase: var(--opening); }
.middle { --phase: var(--middle); }
.final { --phase: var(--final); }
.row, .group { display: flex; align-items: center; }
.row { flex-wrap: wrap; gap: 6px 10px; margin: 12px 0; }
.controls { gap: 12px 20px; align-items: end; }
.controls > * { display: grid; gap: 4px; min-width: 0; font-size: 13px; }
.controls > label { flex: 1 1 130px; }
.controls > label:first-child { flex: 2 1 200px; }
.preview :is(button, select, input:not([type=range])) {
  min-width: 0; height: 34px; padding: 0 10px; border-radius: 6px;
  border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1); font-size: 14px;
}
.preview :is(button, select, summary) { cursor: pointer; }
.preview select { appearance: auto; }
.preview input[type=number] { width: 82px; }
.preview input[type=range] { appearance: auto; flex: 1; min-width: 50px; accent-color: var(--vp-c-brand-1); }
.group button:not(:first-child) { margin-left: -1px; border-top-left-radius: 0; border-bottom-left-radius: 0; }
.group button:not(:last-child) { border-top-right-radius: 0; border-bottom-right-radius: 0; }
.preview button[aria-pressed=true], .preview button:hover {
  position: relative; border-color: var(--vp-c-brand-1); background: var(--vp-c-bg); z-index: 1;
}
.preview button[aria-pressed=true] { background: var(--vp-c-brand-soft); }
.preview :focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.starts { gap: 6px; }
.starts button { height: 30px; }
.map { outline: 1px solid var(--vp-c-divider); border-radius: 8px; margin-top: 18px; }
.legend { padding: 9px 10px 0; font-size: 12px; gap: 5px 14px; }
.legend i { display: inline-block; background: var(--phase); width: 13px; height: 5px; border-radius: 2px; margin: 0 5px 2px 0; }
svg { display: block; font-size: 12px; fill: var(--vp-c-text-2); touch-action: pan-y; user-select: none; }
.labels { font-size: 13px; font-weight: 600; fill: var(--vp-c-text-1); stroke: var(--vp-c-bg); stroke-width: 4px; paint-order: stroke; }
.facts { gap: 3px 16px; font-size: 13px; margin: 16px 0 8px; }
.chart { position: relative; cursor: crosshair; }
.tip {
  position: absolute; bottom: calc(100% + 4px); width: 222px; max-width: 100%; pointer-events: none;
  padding: 6px; text-align: center; font-size: 12px; border-radius: 6px;
  background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1);
}
.preview details { margin: 16px 0; padding: 10px 0; border-block: 1px solid var(--vp-c-divider); }
.preview summary { color: var(--vp-c-text-1); font-weight: 600; }
.preview table { width: 100%; display: table; margin: 10px 0 0; table-layout: fixed; }
.preview :is(th, td) { padding: 6px; font-size: 13px; overflow-wrap: anywhere; }
.preview small { display: block; font-size: 12px; }
.preview a { color: var(--vp-c-text-1); }
@media (max-width: 640px) {
  .preview tr { display: grid; grid-template-columns: 1fr 1.3fr .8fr; padding: 6px 0; }
  .preview :is(th, td) { padding: 2px 4px; font-size: 12px; border: 0; }
  .preview th:nth-child(n+4) { display: none; }
  td[data-name] { grid-column: 1 / -1; }
  td[data-name]::before { content: attr(data-name); margin-right: 8px; font-weight: 600; }
  .preview button { padding-inline: 8px; }
}
</style>
