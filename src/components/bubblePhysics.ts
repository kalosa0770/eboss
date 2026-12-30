export type Spring = { position: number; velocity: number }

export function springStep(position: number, velocity: number, target: number, delta: number, stiffness = 37, damping = 8): Spring {
  const step = Math.min(Math.max(delta, 0), 1 / 30)
  const acceleration = (target - position) * stiffness - velocity * damping
  const nextVelocity = velocity + acceleration * step
  return { position: position + nextVelocity * step, velocity: nextVelocity }
}

export function bubbleInfluence(distance: number, range: number) {
  return Math.max(0, 1 - distance / range) ** 2
}

export function pressureWave(distance: number, elapsed: number) {
  if (elapsed < 0 || elapsed > 2.4) return 0
  const front = elapsed * .83
  return Math.exp(-(((distance - front) / .16) ** 2)) * Math.max(0, 1 - elapsed / 2.4)
}

export function cubicPoint(start: number, first: number, second: number, end: number, progress: number) {
  const inverse = 1 - progress
  return inverse ** 3 * start + 3 * inverse ** 2 * progress * first + 3 * inverse * progress ** 2 * second + progress ** 3 * end
}

export function mixColor(first: number[], second: number[], amount: number) {
  const blend = Math.min(1, Math.max(0, amount))
  return first.map((channel, index) => Math.round(channel + (second[index] - channel) * blend))
}
