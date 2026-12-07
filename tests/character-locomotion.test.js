import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import { createCharacterLocomotion } from '../src/character-locomotion.js';
import { createWalkCycle, splitMotionFrame } from '../src/character-motion.js';
import { WALK_SPEED, RUN_SPEED } from '../src/character-metrics.js';

const UP = new Vector3(0, 1, 0);
const FORWARD = new Vector3(0, 0, 1);
const ZERO = new Vector3();
const DT = 1 / 60;

function runner() {
  const motion = createCharacterLocomotion();
  const heading = FORWARD.clone();
  const advance = (input = FORWARD, targetSpeed = WALK_SPEED, delta = DT, normal = UP) =>
    motion.advance({ input, normal, heading, targetSpeed, delta });
  return { motion, heading, advance };
}

function cruise(actor, count = 60, speed = WALK_SPEED) {
  for (let i = 0; i < count; i++) actor.advance(FORWARD, speed);
}

test('starting builds speed smoothly and releasing finishes within a short stopping distance', () => {
  const actor = runner();
  let previous = 0;
  for (let i = 0; i < 60; i++) {
    const speed = actor.advance();
    assert.ok(speed >= previous && speed <= WALK_SPEED);
    assert.ok(actor.motion.direction.distanceTo(FORWARD) < 1e-12);
    previous = speed;
  }
  assert.ok(previous > WALK_SPEED * .999);
  let distance = 0;
  for (let i = 0; i < 30; i++) {
    const speed = actor.advance(ZERO, 0);
    assert.ok(speed <= previous, 'releasing must never increase velocity');
    distance += speed * DT;
    previous = speed;
  }
  assert.equal(actor.motion.speed, 0);
  assert.ok(distance > .03 && distance < .06, `stopping distance ${distance}`);
});

test('an about-face pivots before advancing and never displaces against the requested direction', () => {
  const actor = runner();
  cruise(actor);
  const reverse = FORWARD.clone().negate();
  const first = actor.advance(reverse);
  assert.equal(first, 0, 'the first reversing frame must not slide backwards at full speed');
  for (let i = 0; i < 18; i++) {
    const speed = actor.advance(reverse);
    assert.ok(speed <= WALK_SPEED);
    if (speed > 0) assert.ok(actor.motion.direction.dot(reverse) > 0);
    assert.ok(actor.motion.direction.distanceTo(actor.heading) < 1e-12,
      'the body faces the direction of its free movement');
  }
  assert.ok(actor.heading.dot(reverse) > .99999);
  assert.ok(actor.motion.speed > WALK_SPEED * .999);
});

test('release while turning brakes from effective movement rather than hidden full-speed pace', () => {
  const actor = runner();
  cruise(actor);
  actor.advance(FORWARD.clone().negate());
  actor.advance(FORWARD.clone().negate());
  const speed = actor.motion.speed;
  const direction = actor.motion.direction.clone();
  const heading = actor.heading.clone();
  assert.ok(speed > 0 && speed < WALK_SPEED * .1);
  const afterRelease = actor.advance(new Vector3(1, 0, 0), 0);
  assert.ok(afterRelease <= speed);
  assert.ok(Math.abs(afterRelease - speed * Math.exp(-26 * DT)) < 1e-12);
  assert.ok(actor.motion.direction.distanceTo(direction) < 1e-12);
  assert.ok(actor.heading.distanceTo(heading) < 1e-12);
});

test('a blocked courier can turn toward input without walking in place', () => {
  const actor = runner();
  const cycle = createWalkCycle();
  const towardWall = new Vector3(1, 0, 0);
  for (let i = 0; i < 30; i++) {
    actor.advance(towardWall);
    actor.motion.stop();
    cycle.advance(actor.motion.speed, DT);
    assert.equal(actor.motion.speed, 0);
  }
  assert.ok(actor.heading.dot(towardWall) > .99999);
  assert.equal(cycle.phase, 0);
  assert.equal(cycle.strength, 0);
  actor.motion.reset();
  assert.equal(actor.motion.direction.lengthSq(), 0);
});

test('braking follows the transported world tangent through either pole', () => {
  for (const sign of [-1, 1]) {
    const normal = new Vector3(.01, sign, 0).normalize();
    const next = new Vector3(-.01, sign, 0).normalize();
    const rotation = new Quaternion().setFromUnitVectors(normal, next);
    const actor = runner();
    const poleward = new Vector3(sign, -.01, 0).normalize();
    actor.heading.copy(poleward);
    for (let i = 0; i < 30; i++) actor.advance(poleward, WALK_SPEED, DT, normal);
    const transported = actor.motion.direction.clone().applyQuaternion(rotation);
    assert.ok(transported.distanceTo(actor.motion.direction) > .01,
      'this crossing must actually rotate the travel tangent');
    actor.motion.transport(rotation);
    actor.heading.applyQuaternion(rotation);
    // A changed view/input basis is immaterial once input is released.
    actor.advance(new Vector3(1, 0, 0), 0, DT, next);
    assert.ok(actor.motion.direction.distanceTo(transported) < 1e-12);
    assert.ok(Math.abs(actor.motion.direction.dot(next)) < 1e-12);
    assert.ok(Math.abs(actor.motion.direction.length() - 1) < 1e-12);
  }
});

test('release at a wall preserves the accepted slide direction and reduced speed', () => {
  const actor = runner();
  cruise(actor);
  const slide = new Vector3(1, 0, 1).normalize();
  actor.motion.accept(slide, WALK_SPEED / 4);
  const afterRelease = actor.advance(ZERO, 0);
  assert.ok(afterRelease > 0 && afterRelease < WALK_SPEED / 4);
  assert.ok(actor.motion.direction.distanceTo(slide) < 1e-12,
    'release must not kick the courier back toward the obstructed direction');
});

test('zero elapsed time cannot change velocity, direction or facing', () => {
  const actor = runner();
  cruise(actor);
  const speed = actor.motion.speed;
  const heading = actor.heading.clone();
  const direction = actor.motion.direction.clone();
  for (const delta of [0, -1, NaN, Infinity]) {
    assert.equal(actor.advance(FORWARD.clone().negate(), RUN_SPEED, delta), speed);
    assert.ok(actor.heading.equals(heading));
    assert.ok(actor.motion.direction.equals(direction));
  }
});

test('direction length and radial components do not add speed or tilt the courier', () => {
  for (const input of [new Vector3(.01, 0, .01), new Vector3(100, 12, 100)]) {
    const actor = runner();
    for (let i = 0; i < 60; i++) {
      const speed = actor.advance(input, WALK_SPEED / 4);
      assert.ok(speed <= WALK_SPEED / 4);
      assert.ok(Math.abs(actor.heading.dot(UP)) < 1e-12);
    }
    assert.ok(actor.motion.speed > WALK_SPEED / 4 * .999);
    assert.ok(actor.heading.dot(new Vector3(1, 0, 1).normalize()) > .99999);
  }
});

function trip(fps) {
  const actor = runner();
  const position = new Vector3();
  for (const [input, speed] of [[FORWARD, RUN_SPEED], [FORWARD.clone().negate(), RUN_SPEED], [ZERO, 0]]) {
    for (let frame = 0; frame < fps; frame++) {
      const { steps, stepDelta } = splitMotionFrame(1 / fps);
      for (let i = 0; i < steps; i++) {
        actor.advance(input, speed, stepDelta);
        position.addScaledVector(actor.motion.direction, actor.motion.speed * stepDelta);
      }
    }
  }
  return { actor, position };
}

test('start, reversal and stop remain comparable at low and high frame rates', () => {
  const sixty = trip(60);
  const fifteen = trip(15);
  const high = trip(144);
  assert.ok(fifteen.position.distanceTo(sixty.position) < 1e-10);
  assert.ok(high.position.distanceTo(sixty.position) < .025,
    'different substep sizes must not produce a noticeably different stopping position');
  assert.ok(high.actor.heading.distanceTo(sixty.actor.heading) < 1e-9);
  assert.equal(high.actor.motion.speed, 0);
  assert.equal(fifteen.actor.motion.speed, 0);
});
