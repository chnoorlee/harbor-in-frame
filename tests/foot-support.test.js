import test from 'node:test';
import assert from 'node:assert/strict';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { createFootSupport } from '../src/foot-support.js';
import { createWalkCycle } from '../src/character-motion.js';
import { sampleCharacterGait, characterStrideLength } from '../src/character-gait.js';

const up = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1);
const flat = point => ({ point: new Vector3(point.x, 0, point.z), normal: up });
const frame = (feet, extras = {}) => ({ feet, normal: up, heading: forward, phase: 0,
  delta: 1 / 60, grounded: true, active: true, querySurface: flat, ...extras });

test('touchdown preserves independent world anchors instead of following each base pose', () => {
  const support = createFootSupport({ maxAnchorDistance: .5 });
  const feet = [new Vector3(-.05, 0, .1), new Vector3(.05, 0, -.1)];
  for (let i = 0; i < 30; i++) support.update(frame(feet));
  const start = support.snapshot();
  feet[0].z += .08;
  feet[1].z -= .04;
  support.update(frame(feet));
  const held = support.snapshot();
  assert.deepEqual(held.feet.map(foot => foot.anchor), start.feet.map(foot => foot.anchor));
  assert.deepEqual(held.feet.map(foot => foot.target), start.feet.map(foot => foot.target));
  assert.equal(held.feet[0].drift, null, 'a target is not an observed rendered sole');
  support.measure([new Vector3(-.05, 0, .12), new Vector3(.05, 0, -.1)]);
  assert.ok(Math.abs(support.snapshot().feet[0].drift - .02) < 1e-9);
  assert.equal(support.snapshot().feet[1].drift, 0);
});

test('each foot releases on its own recovery phase and replants at its next contact', () => {
  const support = createFootSupport();
  const feet = [new Vector3(-.05, 0, 0), new Vector3(.05, 0, 0)];
  for (let i = 0; i < 30; i++) support.update(frame(feet));
  for (let i = 0; i < 20; i++) support.update(frame(feet, { speed: 1, phase: Math.PI * 1.5 }));
  assert.equal(support.snapshot().feet[0].mode, 'free');
  assert.equal(support.snapshot().feet[1].mode, 'planted');
  feet[0].z += .09;
  support.update(frame(feet, { speed: 1, phase: .02 }));
  assert.equal(support.snapshot().feet[0].anchor[2], .09);
  assert.equal(support.snapshot().feet[1].anchor[2], 0);
});

test('sharp stationary turns replant one foot at a time and do not pin both at the old heading', () => {
  const support = createFootSupport();
  const feet = [new Vector3(-.05, 0, 0), new Vector3(.05, 0, 0)];
  for (let i = 0; i < 30; i++) support.update(frame(feet));
  const backward = new Vector3(0, 0, -1);
  support.update(frame(feet, { heading: backward }));
  assert.equal(support.snapshot().feet.filter(foot => foot.mode === 'releasing').length, 1);
  for (let i = 0; i < 70; i++) {
    support.update(frame(feet, { heading: backward }));
    assert.ok(support.snapshot().feet.filter(foot => foot.mode === 'releasing').length <= 1);
  }
  assert.ok(support.snapshot().feet.every(foot => foot.contact && foot.mode === 'planted'));
});

test('reach limits release unreachable targets without moving the actor or permanently locking a leg', () => {
  const support = createFootSupport({ maxAnchorDistance: .1 });
  const feet = [new Vector3(-.05, 0, 0), new Vector3(.05, 0, 0)];
  for (let i = 0; i < 30; i++) support.update(frame(feet));
  feet.forEach(point => { point.z = .3; });
  for (let i = 0; i < 90; i++) support.update(frame(feet));
  assert.ok(support.snapshot().feet.every(foot => Math.abs(foot.anchor[2] - .3) < 1e-9));
  assert.deepEqual(feet.map(point => point.z), [.3, .3], 'inputs are never adjusted to satisfy a lock');
});

test('two feet query distinct raised supports and accept radial gravity at the equator', () => {
  const radial = new Vector3(1, 0, 0), north = new Vector3(0, 1, 0);
  const feet = [new Vector3(18, .05, 0), new Vector3(18, -.05, 0)];
  const queried = [];
  const support = createFootSupport();
  const querySurface = (point, normal, index) => {
    queried.push(index);
    assert.deepEqual(normal.toArray(), radial.toArray());
    return { point: new Vector3(18 + index * .035, point.y, point.z), normal: radial };
  };
  for (let i = 0; i < 30; i++) support.update(frame(feet, { normal: radial, heading: north, querySurface }));
  const snapshot = support.snapshot();
  assert.ok(queried.includes(0) && queried.includes(1));
  assert.equal(snapshot.feet[0].anchor[0], 18);
  assert.equal(snapshot.feet[1].anchor[0], 18.035);
  assert.ok(snapshot.feet.every(foot => foot.normal[0] === 1));
});

test('moving supports restore local anchors and normals from current transforms, then release on removal', () => {
  let matrix = new Matrix4();
  let alive = true;
  const support = createFootSupport({ resolveSupport: id => id === 'ferry-deck' && alive ? matrix : null, maxAnchorDistance: 2 });
  const feet = [new Vector3(-.05, 0, 0), new Vector3(.05, 0, 0)];
  const querySurface = point => alive ? { point: point.clone(), normal: up, supportId: 'ferry-deck', matrixWorld: matrix } : null;
  for (let i = 0; i < 30; i++) support.update(frame(feet, { querySurface }));
  matrix = new Matrix4().compose(new Vector3(0, 0, .2), new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), .2), new Vector3(1, 1, 1));
  const movedFeet = feet.map(point => point.clone().applyMatrix4(matrix));
  support.update(frame(movedFeet, { querySurface }));
  const moving = support.snapshot();
  assert.ok(new Vector3(...moving.feet[0].anchor).distanceTo(movedFeet[0]) < 1e-9);
  assert.ok(new Vector3(...moving.feet[0].normal).distanceTo(up.clone().transformDirection(matrix)) < 1e-9);
  alive = false;
  for (let i = 0; i < 30; i++) support.update(frame(movedFeet, { querySurface }));
  assert.ok(support.snapshot().feet.every(foot => foot.anchor === null && foot.mode === 'free'));
  assert.ok(support.result.feet.every(foot => foot.weight === 0));
});

test('ground loss releases both feet and returns finite neutral pelvis compensation', () => {
  const support = createFootSupport();
  const feet = [new Vector3(-.05, 0, 0), new Vector3(.05, 0, 0)];
  for (let i = 0; i < 30; i++) support.update(frame(feet));
  for (let i = 0; i < 30; i++) support.update(frame(feet, { grounded: false }));
  assert.ok(support.result.feet.every(foot => !foot.hasAnchor && foot.weight === 0));
  assert.equal(support.snapshot().state, 'airborne');
  assert.ok(Number.isFinite(support.result.pelvisOffset));
});

test('stationary turn steps release the swinging foot instead of pinning both feet', () => {
  const support = createFootSupport();
  const feet = [new Vector3(-.05, 0, 0), new Vector3(.05, 0, 0)];
  for (let i = 0; i < 30; i++) support.update(frame(feet));
  for (let i = 0; i < 20; i++) support.update(frame(feet, { angularSpeed: 2, phase: Math.PI * 1.5 }));
  assert.equal(support.result.state, 'turning');
  assert.equal(support.result.feet[0].stance, false);
  assert.equal(support.result.feet[0].hasAnchor, false);
  assert.equal(support.result.feet[1].contact, true);
  for (let i = 0; i < 30; i++) support.update(frame(feet, { angularSpeed: 0, phase: Math.PI * 1.5 }));
  assert.ok(support.result.feet.every(foot => foot.contact));
});

test('an unreachable stance anchor releases even while the other foot is swinging', () => {
  const support = createFootSupport({maxAnchorDistance:.1});
  const feet = [new Vector3(-.05,0,0),new Vector3(.05,0,0)];
  for(let i=0;i<30;i++) support.update(frame(feet));
  feet[0].z=.25;
  support.update(frame(feet,{speed:.5,phase:Math.PI*.4}));
  assert.equal(support.result.feet[0].reason,'stride-reach');
  assert.equal(support.result.feet[0].mode,'releasing');
  assert.equal(support.result.feet[1].reason,'swing');
  assert.equal(support.result.feet[1].mode,'releasing');
});

test('plant blending has the same elapsed-time result at 30 and 120 updates per second', () => {
  const simulate = rate => {
    const support = createFootSupport();
    const feet = [new Vector3(-.05, .025, 0), new Vector3(.05, .015, 0)];
    for (let i = 0; i < rate / 10; i++) support.update(frame(feet, { delta: 1 / rate }));
    return support.snapshot();
  };
  const a = simulate(30), b = simulate(120);
  a.feet.forEach((foot, i) => {
    assert.ok(Math.abs(foot.lockWeight - b.feet[i].lockWeight) < 1e-12);
    assert.ok(new Vector3(...foot.target).distanceTo(new Vector3(...b.feet[i].target)) < 1e-12);
  });
});

test('different actors own gait phases, scaled step lengths and explicit motion states', () => {
  const short = createWalkCycle({ scale: .3, walkSpeed: 1, runSpeed: 2, gait: { thigh: .35, shin: .35 } });
  const tall = createWalkCycle({ scale: .4, walkSpeed: 1, runSpeed: 2, gait: { thigh: .45, shin: .45 }, phase: 1 });
  short.advance(1, 1 / 60);
  assert.equal(short.state, 'start');
  for (let i = 0; i < 60; i++) { short.advance(1, 1 / 60); tall.advance(1, 1 / 60); }
  assert.equal(short.state, 'walk');
  assert.notEqual(short.phase, tall.phase);
  short.advance(0, 1 / 60);
  assert.equal(short.state, 'stop');
  for (let i = 0; i < 60; i++) short.advance(0, 1 / 60);
  assert.equal(short.state, 'idle');
  short.advance(0, 1 / 60, { angularSpeed: 2 });
  assert.equal(short.state, 'turn');
  short.advance(0, 1 / 60, { interacting: true });
  assert.equal(short.state, 'interact');
  assert.ok(characterStrideLength(1, 0, { thigh: .45, shin: .45 }) > characterStrideLength(1, 0, { thigh: .35, shin: .35 }));
  for (const length of [.3, .45]) {
    const gait = sampleCharacterGait(1.3, 1, 0, { thigh: length, shin: length });
    assert.ok(gait.legs.every(leg => Number.isFinite(leg.hip + leg.knee + leg.ankle.y + leg.ankle.z)));
  }
});
