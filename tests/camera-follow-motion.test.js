import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import { createFollowTransport, recoverFollowYaw } from '../src/camera-follow-motion.js';
import { createFollowPose } from '../src/planet-camera.js';
import { WALK_SPEED } from '../src/character-metrics.js';

test('continuous travel carries the follow anchor without a speed-dependent stop-and-catch-up', () => {
  for (const fps of [15, 30, 60, 120]) {
    const transport = createFollowTransport();
    const position = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0), rotation = new Quaternion();
    const offset = new Vector3(0, .45, .1), focus = position.clone().add(offset), oldFocus = focus.clone();
    transport.update({position, normal, focus, rotation});
    for (let frame = 0; frame < fps * 3; frame++) {
      position.x += WALK_SPEED / fps;
      const target = position.clone().add(offset);
      const rate = 1 - Math.exp(-12 / fps);
      oldFocus.lerp(target, rate);
      transport.update({position, normal, focus, rotation});
      focus.lerp(target, rate);
    }
    assert.ok(oldFocus.distanceTo(position.clone().add(offset)) > .075, 'the former world-space lerp has a visible persistent lag');
    assert.ok(focus.distanceTo(position.clone().add(offset)) < 1e-10, `${fps} fps: walking must not move the actor away from its framing anchor`);
    const stopped = focus.clone();
    for (let frame = 0; frame < fps / 2; frame++) {
      transport.update({position, normal, focus, rotation});
      focus.lerp(position.clone().add(offset), 1 - Math.exp(-12 / fps));
    }
    assert.ok(focus.distanceTo(stopped) < 1e-10, 'releasing movement must not leave a camera catch-up drift');
  }
});

test('the camera orbit follows spherical ground across the poles without a lagging horizon', () => {
  const transport = createFollowTransport(), sampler = createFollowPose();
  let normal = new Vector3(0, 0, 1);
  const forward = new Vector3(0, 1, 0), position = normal.clone().multiplyScalar(19);
  const initial = sampler.sample({position, normal, forward});
  const focus = initial.focus.clone(), rotation = initial.rotation.clone();
  transport.update({position, normal, focus, rotation});
  for (let frame = 1; frame <= 720; frame++) {
    const next = new Vector3(0, Math.sin(frame * Math.PI / 360), Math.cos(frame * Math.PI / 360));
    forward.applyQuaternion(new Quaternion().setFromUnitVectors(normal, next));
    normal = next;
    position.copy(normal).multiplyScalar(19);
    transport.update({position, normal, focus, rotation});
    const expected = sampler.sample({position, normal, forward});
    assert.ok(focus.distanceTo(expected.focus) < 1e-9);
    assert.ok(rotation.angleTo(expected.rotation) < 1e-7, 'walking over the pole must carry, rather than chase, the local up direction');
  }
});

test('overview transitions and teleports do not drag the previous street camera into the new shot', () => {
  const transport = createFollowTransport();
  const position = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0);
  const focus = new Vector3(0, 18.4, 0), rotation = new Quaternion();
  transport.update({position, normal, focus, rotation});
  position.x += .1;
  const before = focus.clone();
  assert.equal(transport.update({position, normal, focus, rotation, enabled:false}), false);
  assert.ok(focus.equals(before));
  assert.equal(transport.update({position, normal, focus, rotation, enabled:true}), false);
  position.x += 8;
  assert.equal(transport.update({position, normal, focus, rotation}), false);
  assert.ok(focus.equals(before));
  transport.reset();
  position.x += .1;
  assert.equal(transport.update({position, normal, focus, rotation}), false);
});

test('avoidance recovery has the same elapsed-time result across frame rates and no angle seam jump', () => {
  for (const initial of [1.13, -2.5, Math.PI + .1]) {
    const results = [];
    for (const fps of [15, 30, 60, 120]) {
      let yaw = initial;
      for (let frame = 0; frame < fps; frame++) yaw = recoverFollowYaw(yaw, 1 / fps);
      results.push(yaw);
    }
    assert.ok(results.every(value => Math.abs(value - results[0]) < 1e-10));
    assert.equal(Math.sign(results[0]), Math.sign(Math.atan2(Math.sin(initial), Math.cos(initial))));
  }
});
