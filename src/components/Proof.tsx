'use client'

import { useEffect, useRef, useState } from 'react'
import { proofMetrics } from './data'
import { Counter, Reveal } from './Motion'
import { bubbleInfluence, cubicPoint, mixColor, pressureWave, springStep } from './bubblePhysics'
import { useMotionPreference } from './motionPreference'

type BurstState = {
  metric: number
  pulse: number
  pointer: { x: number; y: number; active: boolean }
  dirty: boolean
}

type Bubble = {
  fraction: number
  angle: number
  reach: number
  phase: number
  bright: boolean
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  radiusVelocity: number
  glow: number
  glowVelocity: number
}

type Tether = { x: number; y: number; firstX: number; firstY: number; secondX: number; secondY: number }

function RadiatingBurst({ active, pulse }: { active: number; pulse: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const state = useRef<BurstState>({ metric: -1, pulse: 0, pointer: { x: 0, y: 0, active: false }, dirty: true })
  const wakeRef = useRef<(() => void) | null>(null)
  const reduced = useMotionPreference()

  useEffect(() => {
    state.current.metric = active
    state.current.pulse = performance.now()
    state.current.dirty = true
    wakeRef.current?.()
  }, [active, pulse])

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return

    let width = 0
    let height = 0
    let frame = 0
    let visible = false
    let previous = 0
    let pointerX = 0
    let pointerY = 0
    let pointerReady = false
    const bubbles: Bubble[] = Array.from({ length: 95 }, (_, index) => {
      const fraction = index / 94
      const angle = -Math.PI + .075 + fraction * (Math.PI - .15)
      const reach = .72 + ((Math.sin(index * 13.37) + 1) / 2) * .26
      return { fraction, angle, reach, phase: index * 2.399, bright: index % 7 === 0 || index % 11 === 0, x: 0, y: 0, vx: 0, vy: 0, radius: 2.1, radiusVelocity: 0, glow: 0, glowVelocity: 0 }
    })
    const particles = Array.from({ length: 46 }, (_, index) => ({
      bubble: Math.floor((index * 31) % bubbles.length),
      phase: (index * .6180339887) % 1,
      speed: .10 + (index % 5) * .019,
      radius: .6 + (index % 4) * .28,
    }))
    const tethers: Tether[] = []

    function wake() {
      if (visible && !document.hidden && !frame) frame = window.requestAnimationFrame(draw)
    }
    wakeRef.current = wake

    function draw(time: number) {
      if (!context || !element) return
      frame = 0
      if (visible && !document.hidden && width && height && (!reduced || state.current.dirty)) {
        const delta = previous ? Math.min(time - previous, 40) : 16
        previous = time
        const current = state.current
        const { pointer } = current
        const easing = reduced ? 1 : 1 - Math.exp(-delta / 125)
        if (pointer.active) {
          if (!pointerReady) { pointerX = pointer.x; pointerY = pointer.y; pointerReady = true }
          pointerX += (pointer.x - pointerX) * easing
          pointerY += (pointer.y - pointerY) * easing
        }

        context.clearRect(0, 0, width, height)
        const center = width * .5
        const horizon = height * .93
        const radiusX = width * .46
        const radiusY = height * .73
        const scale = Math.min(1.15, Math.max(.65, width / 850))
        const focus = current.metric < 0 ? -1 : [.13, .38, .62, .87][current.metric]
        const elapsed = (time - current.pulse) / 1000
        const glow = context.createRadialGradient(center, horizon, 0, center, horizon, Math.max(width * .42, height * .82))
        glow.addColorStop(0, 'rgba(198,240,33,.09)')
        glow.addColorStop(.38, 'rgba(111,132,77,.055)')
        glow.addColorStop(.7, 'rgba(87,105,113,.025)')
        glow.addColorStop(1, 'rgba(198,240,33,0)')
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)

        for (const [index, bubble] of bubbles.entries()) {
          const selected = focus < 0 ? 0 : Math.max(0, 1 - Math.abs(bubble.fraction - focus) / .28)
          const distance = Math.hypot(Math.cos(bubble.angle) * radiusX * bubble.reach, Math.sin(bubble.angle) * radiusY * bubble.reach) / Math.max(radiusX, radiusY)
          const wave = !reduced && current.metric >= 0 ? pressureWave(distance, elapsed) : 0
          const sectorWave = wave * (.3 + selected * .7)
          const baseX = center + Math.cos(bubble.angle) * radiusX * bubble.reach
          const baseY = horizon + Math.sin(bubble.angle) * radiusY * bubble.reach
          const pointerDistance = Math.hypot(baseX + bubble.x - pointerX, baseY + bubble.y - pointerY)
          const influence = pointer.active && !reduced ? bubbleInfluence(pointerDistance, Math.max(90, width * .18)) : 0
          const directionX = (baseX - pointerX) / Math.max(pointerDistance, 1)
          const directionY = (baseY - pointerY) / Math.max(pointerDistance, 1)
          const magnetic = pointerDistance < 34 * scale ? -1 : .55
          const ripple = Math.sin(pointerDistance * .065 - time / 210) * influence
          const ambientX = reduced ? 0 : Math.sin(time / 1500 + bubble.phase) * 6 * scale
          const ambientY = reduced ? 0 : Math.cos(time / 1250 + bubble.phase) * 8 * scale
          const targetX = ambientX - directionX * magnetic * influence * 27 * scale + directionY * (reduced ? 0 : ripple * 6 * scale)
          const targetY = ambientY - directionY * magnetic * influence * 27 * scale - directionX * (reduced ? 0 : ripple * 6 * scale) - sectorWave * 19 * scale - selected * 13 * scale
          const spring = reduced ? 1 : delta / 1000
          const nextX = springStep(bubble.x, bubble.vx, targetX, spring)
          const nextY = springStep(bubble.y, bubble.vy, targetY, spring)
          bubble.x = reduced ? targetX : nextX.position
          bubble.y = reduced ? targetY : nextY.position
          bubble.vx = nextX.velocity
          bubble.vy = nextY.velocity

          const breathing = reduced ? 0 : (Math.sin(time / 850 + bubble.phase) + 1) / 2
          const radius = (bubble.bright ? 2.8 : 2.1) * scale + breathing * 1.15 * scale
          const nextRadius = springStep(bubble.radius, bubble.radiusVelocity, radius * (1 + influence * .75 + sectorWave * .3), spring, 28, 7)
          bubble.radius = reduced ? radius : nextRadius.position
          bubble.radiusVelocity = nextRadius.velocity
          const shimmer = reduced ? 0 : (Math.sin(time / 1700 + bubble.phase) + 1) / 2
          const nextGlow = springStep(bubble.glow, bubble.glowVelocity, (bubble.bright ? .29 : .08) + shimmer * .12 + influence * .75 + selected * .62 + sectorWave * .42, spring, 29, 8)
          bubble.glow = reduced ? (bubble.bright ? .29 : .08) + selected * .62 : nextGlow.position
          bubble.glowVelocity = nextGlow.velocity
          const intensity = Math.min(1, bubble.glow)
          const color = mixColor(intensity < .38 ? [128, 143, 155] : [130, 145, 89], [198, 240, 33], intensity)
          const tipX = baseX + bubble.x
          const tipY = baseY + bubble.y
          const startX = center + (bubble.fraction - .5) * 9 * scale
          const firstX = center + (tipX - center) * .40 + Math.sin(bubble.phase + (reduced ? 0 : time / 2300)) * 8 * scale + bubble.x * .45
          const firstY = horizon + (tipY - horizon) * .37 + bubble.y * .25
          const secondX = center + (tipX - center) * .76 + Math.cos(bubble.phase + (reduced ? 0 : time / 1900)) * 9 * scale + bubble.x * .7
          const secondY = horizon + (tipY - horizon) * .72 + bubble.y * .64
          tethers[index] = { x: tipX, y: tipY, firstX, firstY, secondX, secondY }

          context.beginPath()
          context.moveTo(startX, horizon)
          context.bezierCurveTo(firstX, firstY, secondX, secondY, tipX, tipY)
          context.strokeStyle = `rgba(${color.join(',')},${.17 + intensity * .43})`
          context.lineWidth = .55 + intensity * .55
          context.stroke()

          if (intensity > .35) {
            context.beginPath()
            context.arc(tipX, tipY, bubble.radius * 2.8, 0, Math.PI * 2)
            context.fillStyle = `rgba(${color.join(',')},${intensity * .075})`
            context.fill()
          }
          context.beginPath()
          context.arc(tipX, tipY, bubble.radius * 1.55, 0, Math.PI * 2)
          context.fillStyle = `rgba(${color.join(',')},${.08 + intensity * .12})`
          context.fill()
          context.beginPath()
          context.arc(tipX, tipY, bubble.radius, 0, Math.PI * 2)
          context.fillStyle = `rgba(${color.join(',')},${.49 + intensity * .45})`
          context.fill()
          context.beginPath()
          context.arc(tipX - bubble.radius * .17, tipY - bubble.radius * .18, bubble.radius * .35, 0, Math.PI * 2)
          context.fillStyle = `rgba(219,244,169,${.10 + intensity * .30})`
          context.fill()
        }

        for (const particle of particles) {
          const bubble = bubbles[particle.bubble]
          const tether = tethers[particle.bubble]
          if (!tether) continue
          const progress = reduced ? .15 + particle.phase * .55 : (time / 1000 * particle.speed + particle.phase) % 1
          const fade = Math.sin(progress * Math.PI) * (1 - Math.min(1, Math.max(0, (progress - .68) / .32)))
          const x = cubicPoint(center, tether.firstX, tether.secondX, tether.x, progress) + Math.sin(particle.phase * 20 + progress * 4) * 4 * scale
          const y = cubicPoint(horizon, tether.firstY, tether.secondY, tether.y, progress)
          const color = mixColor([125, 142, 154], [198, 240, 33], Math.max(bubble.glow, .14))
          context.beginPath()
          context.arc(x, y, particle.radius * scale, 0, Math.PI * 2)
          context.fillStyle = `rgba(${color.join(',')},${fade * (.32 + bubble.glow * .3)})`
          context.fill()
        }
        current.dirty = false
      }
      if (!reduced) wake()
    }

    function resize() {
      if (!element || !context) return
      const rect = element.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      element.width = Math.round(width * ratio)
      element.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      state.current.dirty = true
      wake()
    }

    function move(event: PointerEvent) {
      if (!element) return
      const rect = element.getBoundingClientRect()
      state.current.pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true }
      state.current.dirty = true
      wake()
    }

    function leave() {
      state.current.pointer.active = false
      state.current.dirty = true
      wake()
    }

    function visibility() {
      if (document.hidden) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else {
        previous = 0
        state.current.dirty = true
        wake()
      }
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(element)
    const visibilityObserver = new IntersectionObserver(entries => {
      const wasVisible = visible
      visible = entries[0].isIntersecting
      if (visible && !wasVisible) {
        previous = 0
        state.current.dirty = true
        wake()
      } else if (!visible && wasVisible) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
    }, { rootMargin: '60px' })
    visibilityObserver.observe(element)
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', leave)
    element.addEventListener('pointercancel', leave)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', leave)
      element.removeEventListener('pointercancel', leave)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', visibility)
      wakeRef.current = null
    }
  }, [reduced])

  return <canvas ref={canvas} className="proof-burst" role="img" aria-label="Interactive bubble network radiating from a central horizon. Pointer movement and the four metrics influence its flow." />
}

export default function Proof() {
  const [selected, setSelected] = useState(-1)
  const [hovered, setHovered] = useState(-1)
  const [focused, setFocused] = useState(-1)
  const [pulse, setPulse] = useState(0)
  const active = hovered >= 0 ? hovered : focused >= 0 ? focused : selected

  return <section className="section proof" id="proof" aria-labelledby="proof-title"><div className="container"><Reveal className="proof-heading"><h2 id="proof-title">The backbone of enterprise reliability</h2></Reveal><Reveal delay={.1}><div className="proof-metrics" aria-label="Enterprise reliability metrics">{proofMetrics.map((metric, index) => <button type="button" className={`proof-metric${active === index ? ' proof-metric-active' : ''}`} key={metric.label} aria-pressed={selected === index} aria-label={`${metric.value}${metric.suffix} ${metric.label}`} onPointerEnter={() => setHovered(index)} onPointerLeave={() => setHovered(-1)} onFocus={() => setFocused(index)} onBlur={() => setFocused(-1)} onClick={() => { setSelected(index); setPulse(value => value + 1) }}><Counter {...metric}/><span>{metric.label}</span></button>)}</div></Reveal><Reveal className="proof-visual" delay={.18}><RadiatingBurst active={active} pulse={pulse}/></Reveal></div></section>
}
