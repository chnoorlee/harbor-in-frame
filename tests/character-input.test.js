import test from 'node:test';
import assert from 'node:assert/strict';
import { MOVEMENT_KEYS, createMovementKeys, createDragGesture } from '../src/character-input.js';

test('only the first direction in a held keyboard gesture captures its movement basis', () => {
  const keys = createMovementKeys();
  assert.deepEqual(keys.press('KeyD'), { handled: true, started: true });
  assert.equal(keys.active, true);
  assert.equal(keys.press('KeyD').started, false, 'auto-repeat must retain the gesture basis');
  assert.equal(keys.press('KeyW').started, false, 'adding a direction must retain the gesture basis');
  keys.release('KeyD');
  assert.equal(keys.active, true);
  assert.equal(keys.press('KeyA').started, false, 'changing a held chord must not capture the rotating camera');
  keys.release('KeyW');
  keys.release('KeyA');
  assert.equal(keys.active, false);
  assert.equal(keys.press('ArrowDown').started, true);
});

test('Shift cannot begin or split a directional gesture', () => {
  const keys = createMovementKeys();
  assert.deepEqual(keys.press('ShiftLeft'), { handled: true, started: false });
  assert.equal(keys.active, false);
  assert.equal(keys.press('KeyD').started, true);
  assert.deepEqual(keys.read(), { x: 1, y: 0, running: true });
  keys.press('ShiftRight');
  keys.release('ShiftLeft');
  assert.equal(keys.read().running, true);
  keys.release('ShiftRight');
  assert.deepEqual(keys.read(), { x: 1, y: 0, running: false });
  assert.equal(keys.active, true);
  assert.equal(keys.press('KeyD').started, false);
});

test('a pointer gesture already in progress prevents a keyboard basis reset', () => {
  const keys = createMovementKeys();
  assert.equal(keys.press('KeyW', { pointerActive: true }).started, false);
  assert.deepEqual(keys.read(), { x: 0, y: 1, running: false });
  keys.release('KeyW');
  assert.equal(keys.press('KeyW').started, true);
});

test('WASD and arrow aliases do not double speed or prematurely end a gesture', () => {
  const keys = createMovementKeys();
  assert.equal(MOVEMENT_KEYS.size, 8);
  keys.press('KeyW');
  keys.press('ArrowUp');
  assert.deepEqual(keys.read(), { x: 0, y: 1, running: false });
  keys.release('KeyW');
  assert.equal(keys.active, true);
  assert.deepEqual(keys.read(), { x: 0, y: 1, running: false });
  keys.press('KeyD');
  keys.press('ArrowRight');
  assert.ok(Math.abs(Math.hypot(keys.read().x, keys.read().y) - 1) < 1e-12);
  assert.equal(keys.read().x, keys.read().y);
});

test('opposed keys retain the gesture until every directional key is released', () => {
  const keys = createMovementKeys();
  keys.press('KeyW');
  keys.press('KeyS');
  assert.deepEqual(keys.read(), { x: 0, y: 0, running: false });
  assert.equal(keys.active, true);
  assert.equal(keys.press('KeyA').started, false);
  keys.clear();
  assert.equal(keys.active, false);
  assert.deepEqual(keys.read(), { x: 0, y: 0, running: false });
  assert.deepEqual(keys.press('Space'), { handled: false, started: false });
  assert.equal(keys.release('Space'), false);
  assert.equal(keys.press('ArrowLeft').started, true);
});

test('a pointer cannot both move and qualify as a tap near the drag threshold', () => {
  for (const distance of [0, 7.8, 7.9, 7.999]) {
    const gesture = createDragGesture(100, 200);
    assert.deepEqual(gesture.update(100 + distance, 200), { x: 0, y: 0 });
    assert.equal(gesture.dragging, false);
    assert.equal(gesture.canTap(120), true);
  }
  const boundary = createDragGesture(100, 200);
  assert.deepEqual(boundary.update(108, 200), { x: 0, y: 0 });
  assert.equal(boundary.dragging, true);
  assert.equal(boundary.canTap(120), false);
  assert.ok(boundary.update(108.001, 200).x > 0);
  assert.equal(boundary.canTap(120), false);
});

test('dragging back to the centre stops movement without turning the gesture into a tap', () => {
  const gesture = createDragGesture(12, 30);
  assert.deepEqual(gesture.update(77, 30), { x: 1, y: 0 });
  assert.deepEqual(gesture.update(12, 30), { x: 0, y: 0 });
  assert.equal(gesture.moved, 65);
  assert.equal(gesture.dragging, true);
  assert.equal(gesture.canTap(200), false);
});

test('analogue dragging is continuous beyond the dead zone and bounded in every direction', () => {
  const gesture = createDragGesture(0, 0);
  assert.ok(gesture.update(8.0001, 0).x < .00001);
  assert.deepEqual(gesture.update(36.5, 0), { x: .5, y: 0 });
  const diagonal = gesture.update(-65, 65);
  assert.ok(Math.abs(Math.hypot(diagonal.x, diagonal.y) - 1) < 1e-12);
  assert.equal(diagonal.x, -diagonal.y);
  assert.deepEqual(gesture.update(0, -1000), { x: 0, y: -1 });
});

test('a stationary long press cannot become a jump when released', () => {
  const gesture = createDragGesture(0, 0);
  assert.equal(gesture.canTap(), true);
  assert.equal(gesture.canTap(350), true);
  for (const elapsed of [350.001, 1000, -1, NaN, Infinity]) assert.equal(gesture.canTap(elapsed), false);
});
