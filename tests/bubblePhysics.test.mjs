import assert from 'node:assert/strict'
import test from 'node:test'
import { bubbleInfluence, cubicPoint, mixColor, pressureWave, springStep } from '../src/components/bubblePhysics.ts'

test('spring converges with damping and clamps oversized frame deltas', () => {
  let position = 0
  let velocity = 0
  for (let frame = 0; frame < 180; frame++) {
    const next = springStep(position, velocity, 20, 1 / 60)
    position = next.position
    velocity = next.velocity
  }
  assert.ok(Math.abs(position - 20) < .01)
  assert.ok(Math.abs(velocity) < .02)
  assert.deepEqual(springStep(0, 0, 20, 2), springStep(0, 0, 20, 1 / 30))
})

test('pointer influence falls off smoothly and never becomes negative', () => {
  assert.equal(bubbleInfluence(0, 100), 1)
  assert.ok(bubbleInfluence(40, 100) > bubbleInfluence(70, 100))
  assert.equal(bubbleInfluence(100, 100), 0)
  assert.equal(bubbleInfluence(150, 100), 0)
})

test('metric pressure travels from the base and fades over time', () => {
  assert.equal(pressureWave(0, 0), 1)
  assert.ok(pressureWave(.5, .6) > pressureWave(.5, 0))
  assert.ok(pressureWave(1, 1.2) > pressureWave(1, 0))
  assert.equal(pressureWave(.5, 3), 0)
  assert.equal(pressureWave(.5, -1), 0)
})

test('micro-bubbles follow the tether endpoints and lime mixing stays bounded', () => {
  assert.equal(cubicPoint(10, 20, 30, 40, 0), 10)
  assert.equal(cubicPoint(10, 20, 30, 40, 1), 40)
  assert.deepEqual(mixColor([0, 20, 40], [200, 120, 140], .5), [100, 70, 90])
  assert.deepEqual(mixColor([0, 20, 40], [200, 120, 140], 2), [200, 120, 140])
})
