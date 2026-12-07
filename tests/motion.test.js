import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { splitMotionFrame, wallSlideCandidates, createWalkCycle } from '../src/character-motion.js';
import { WALK_SPEED, RUN_SPEED } from '../src/character-metrics.js';
import { RADIUS } from '../src/planet-map.js';

function travel(framesPerSecond) {
  let speed = 0;
  const position = new Vector3(0, 0, 1);
  for (let frame = 0; frame < framesPerSecond * 3; frame++) {
    const { steps, stepDelta } = splitMotionFrame(1 / framesPerSecond);
    for (let step = 0; step < steps; step++) {
      speed = WALK_SPEED + (speed - WALK_SPEED) * Math.exp(-18 * stepDelta);
      position.applyAxisAngle(new Vector3(0, 1, 0), speed * stepDelta / RADIUS);
    }
  }
  return position;
}

test('a low frame rate retains walking distance while collision substeps stay short', () => {
  const sixty = travel(60);
  assert.ok(travel(15).distanceTo(sixty) * RADIUS < 1e-8,
    '15 fps must not slow the courier to 67.5% of normal walking speed');
  assert.ok(travel(8).distanceTo(sixty) * RADIUS < .002,
    'a slower frame may contain more substeps without altering walking speed');
  for (const fps of [8, 15, 24, 60, 144]) {
    const frame = splitMotionFrame(1 / fps);
    assert.ok(frame.stepDelta <= 1 / 60 + 1e-12);
    assert.ok(Math.abs(frame.steps * frame.stepDelta - 1 / fps) < 1e-12);
    assert.ok(RUN_SPEED * frame.stepDelta < .04, 'one running step cannot skip a thin wall');
  }
});

test('returning after a suspended tab cannot replay a long movement backlog', () => {
  const frame = splitMotionFrame(12);
  assert.equal(frame.elapsed, .25);
  assert.equal(frame.steps, 15);
  for (const seconds of [-1, NaN, Infinity]) {
    assert.deepEqual(splitMotionFrame(seconds), { elapsed: 0, steps: 0, stepDelta: 0 });
  }
});

test('a half-strength diagonal stick preserves half the wall-sliding speed', () => {
  const full = wallSlideCandidates(Math.SQRT1_2, Math.SQRT1_2, WALK_SPEED);
  const half = wallSlideCandidates(Math.SQRT1_2 / 2, Math.SQRT1_2 / 2, WALK_SPEED / 2);
  assert.equal(full.length, 2);
  assert.ok(Math.abs(full[0].speed - WALK_SPEED * Math.SQRT1_2) < 1e-12);
  assert.ok(Math.abs(half[0].speed / full[0].speed - .5) < 1e-12,
    'stick strength must not be multiplied into the same velocity twice');
  assert.ok(Math.abs(Math.hypot(full[0].speed, full[1].speed) - WALK_SPEED) < 1e-12);
});

test('wall sliding tries the intended dominant direction and retains its sign', () => {
  const [first, second] = wallSlideCandidates(-.2, -.7, WALK_SPEED * Math.hypot(.2, .7));
  assert.equal(first.x, 0);
  assert.equal(first.y, -1);
  assert.equal(second.x, -1);
  assert.equal(second.y, 0);
  assert.ok(first.speed > second.speed);
  assert.deepEqual(wallSlideCandidates(0, 0, WALK_SPEED), []);
});

function walkCycle(speed, duration = 1, options) {
  const cycle = createWalkCycle();
  for (let i = 0; i < duration * 60; i++) cycle.advance(speed, 1 / 60, options);
  return cycle;
}

test('walk and run retain their cadence while gentle input slows the steps', () => {
  assert.ok(Math.abs(walkCycle(WALK_SPEED).phase - 10.8 % (Math.PI * 2)) < 1e-12);
  assert.ok(Math.abs(walkCycle(RUN_SPEED).phase - 15 % (Math.PI * 2)) < 1e-12);
  const gentle = walkCycle(WALK_SPEED / 4);
  assert.ok(Math.abs(gentle.phase - 5.4) < 1e-12, 'gentle walking must not keep full-speed foot cadence');
  assert.ok(gentle.strength > .49 && gentle.strength < .51);
});

test('idle, paused and airborne states stop the foot cycle without restarting on a random foot', () => {
  for (const options of [{ active: false }, { grounded: false }, {}]) {
    const cycle = walkCycle(WALK_SPEED, .5);
    const phase = cycle.phase;
    const speed = Object.keys(options).length ? WALK_SPEED : 0;
    for (let i = 0; i < 60; i++) cycle.advance(speed, 1 / 60, options);
    assert.equal(cycle.phase, phase);
    assert.equal(cycle.strength, 0);
    cycle.advance(WALK_SPEED, 0);
    assert.equal(cycle.phase, phase);
    cycle.reset();
    assert.equal(cycle.phase, 0);
    assert.equal(cycle.strength, 0);
  }
});
