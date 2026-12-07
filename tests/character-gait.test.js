import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleCharacterGait } from '../src/character-gait.js';
import { Vector3 } from 'three';
import { makeCast } from '../src/planet-characters.js';

const TAU = Math.PI * 2;
function rotations(gait) {
  return [
    ...Object.values(gait.body), ...Object.values(gait.head), ...Object.values(gait.bag),
    ...gait.legs.flatMap(leg => [leg.hip, leg.knee, leg.foot, leg.solePitch, leg.roll, leg.arm, leg.armYaw, leg.armRoll, leg.elbow]),
  ];
}

test('the foot cycle is continuous at key poses and when it wraps', () => {
  for (let tick = 0; tick <= 200; tick++) {
    const phase = tick / 200 * TAU;
    const pose = rotations(sampleCharacterGait(phase, 1));
    const after = rotations(sampleCharacterGait(phase + 1e-6, 1));
    const loop = rotations(sampleCharacterGait(phase + TAU, 1));
    assert.ok(pose.every(Number.isFinite));
    pose.forEach((value, index) => {
      assert.ok(Math.abs(value - after[index]) < 1e-4, `joint ${index} jumps at ${phase}`);
      assert.ok(Math.abs(value - loop[index]) < 1e-12, `joint ${index} is not periodic`);
    });
  }
});

test('the recovery knee bends while the supporting leg stays nearly straight', () => {
  const pose = sampleCharacterGait(.76 * TAU, 1);
  const recovering = pose.legs[0], planted = pose.legs[1];
  assert.equal(recovering.stance, false);
  assert.equal(planted.stance, true);
  assert.ok(recovering.knee > .8, 'the recovering foot needs knee clearance');
  assert.ok(planted.knee < .16, 'the supporting leg must not crouch with the recovering leg');
  const opposite = sampleCharacterGait(.26 * TAU, 1);
  assert.ok(opposite.legs[1].knee > .8);
  assert.ok(opposite.legs[0].knee < .16);
});

test('planted soles stay level between the heel strike and toe off', () => {
  for (const fraction of [.10, .20, .30, .40]) {
    const gait = sampleCharacterGait(fraction * TAU, 1);
    const planted = gait.legs[0];
    assert.ok(Math.abs(gait.body.x + planted.hip + planted.knee + planted.foot) < 1e-12,
      'the support shoe must not tip up as the hip travels over it');
  }
  assert.ok(sampleCharacterGait(0, 1).legs[0].solePitch < 0, 'heel strike raises the toe');
  assert.ok(sampleCharacterGait(.60 * TAU, 1).legs[0].solePitch > 0, 'toe off raises the heel');
});

test('stopping returns to one relaxed pose regardless of the frozen phase', () => {
  const idle = rotations(sampleCharacterGait(0, 0));
  for (const phase of [0, .8, Math.PI, TAU - .001, -2, Infinity, NaN]) {
    assert.deepEqual(rotations(sampleCharacterGait(phase, 0)), idle);
  }
  const resting = sampleCharacterGait(0, 0);
  assert.notEqual(resting.legs[0].elbow, resting.legs[1].elbow, 'resting arms should not be rigid mirror images');
  for (const strength of [-1, NaN, Infinity, 2]) {
    assert.ok(rotations(sampleCharacterGait(.7, strength)).every(Number.isFinite));
  }
});

test('the animated courier plants one real shoe and clears the recovering shoe throughout a stride', () => {
  const actor = makeCast()({coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail'});
  const soles = [], point = new Vector3();
  actor.root.traverse(part => { if (part.name === 'shoe-sole') soles.push(part); });
  assert.equal(soles.length, 2);
  let recoveryClearance = 0;
  for (let tick = 0; tick <= 48; tick++) {
    const phase = tick / 48 * TAU;
    actor.pose(Math.sin(phase) * .59, 0, 0, {phase, strength:1});
    actor.root.updateMatrixWorld(true);
    const heights = soles.map(sole => {
      let height = Infinity;
      const vertices = sole.geometry.attributes.position;
      for (let index = 0; index < vertices.count; index++) {
        point.fromBufferAttribute(vertices, index).applyMatrix4(sole.matrixWorld);
        assert.ok(Number.isFinite(point.x + point.y + point.z));
        height = Math.min(height, point.y);
      }
      return height;
    });
    assert.ok(Math.abs(Math.min(...heights) - .012) < 1e-6, 'the support sole must touch the street');
    assert.ok(heights.every(height => height >= .01199), 'neither shoe can penetrate the street');
    if (tick / 48 >= .7 && tick / 48 <= .82) recoveryClearance = Math.max(recoveryClearance, heights[0] - heights[1]);
  }
  assert.ok(recoveryClearance > .045, 'the recovering left shoe must lift clear of the planted right shoe');
  actor.pose(0, 0, 0, {phase:1, strength:0});
  const resting = actor.root.getObjectByName('body-pivot').rotation.toArray();
  actor.pose(0, 0, 0, {phase:5, strength:0});
  assert.deepEqual(actor.root.getObjectByName('body-pivot').rotation.toArray(), resting);
});
