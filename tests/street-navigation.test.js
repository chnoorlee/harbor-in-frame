import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import { createStreetNavigation } from '../src/street-navigation.js';
import { greatCircleLeg, sampleLeg } from '../src/harbour-navigation.js';
import { normalAt, RADIUS } from '../src/planet-map.js';

const point = (x, y) => normalAt(x / RADIUS * 180 / Math.PI, y / RADIUS * 180 / Math.PI);
const xy = (radial) => [Math.atan2(radial.x, radial.z) * RADIUS, Math.asin(radial.y) * RADIUS];

function assertSafe(origin, destination, route, canWalk) {
  assert.ok(route.length, 'must find a route');
  assert.ok(route.at(-1).distanceTo(destination) < 1e-8, 'must reach the exact requested endpoint');
  let start = origin;
  const sample = new Vector3();
  for (const end of route) {
    const leg = greatCircleLeg(start, end);
    const count = Math.ceil(leg.angle * RADIUS / 0.04);
    for (let i = 0; i <= count; i += 1) {
      sampleLeg(leg, count ? leg.angle * i / count : 0, sample);
      assert.ok(canWalk(sample), 'every simplified segment must avoid solid geometry');
      assert.ok(Math.abs(sample.length() - 1) < 1e-8, 'route must stay on the sphere');
    }
    start = end;
  }
}

test('street routes bend around a house and retain safe segments after simplification', () => {
  const canWalk = radial => { const [x, y] = xy(radial); return Math.abs(x) >= 0.8 || Math.abs(y) >= 1.4; };
  const navigation = createStreetNavigation(canWalk);
  const origin = point(-3, 0), destination = point(3, 0);
  const route = navigation.findRoute(origin, destination);
  assert.ok(route.length > 1, 'straight route crosses the house');
  assertSafe(origin, destination, route, canWalk);
});

test('spherical street grid crosses the longitude seam and handles polar routes', () => {
  for (const center of [normalAt(180, 0), normalAt(0, 90), normalAt(0, -90)]) {
    const rotation = new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), center);
    const inverse = rotation.clone().invert();
    const canWalk = radial => {
      const [x, y] = xy(radial.clone().applyQuaternion(inverse));
      return Math.abs(x) >= 0.65 || Math.abs(y) >= 1.2;
    };
    const origin = point(-2.4, 0).applyQuaternion(rotation);
    const destination = point(2.4, 0).applyQuaternion(rotation);
    const navigation = createStreetNavigation(canWalk);
    assertSafe(origin, destination, navigation.findRoute(origin, destination), canWalk);
  }
});

test('nearest walkable anchors are bounded, deterministic and do not alter their source', () => {
  const canWalk = radial => radial.angleTo(new Vector3(0, 0, 1)) * RADIUS >= 0.65;
  const navigation = createStreetNavigation(canWalk);
  const origin = point(0, 0), before = origin.clone();
  const snapped = navigation.nearestWalkable(origin, 1);
  assert.ok(snapped && canWalk(snapped));
  assert.ok(snapped.angleTo(origin) * RADIUS <= 1 + 1e-8);
  assert.deepEqual(snapped.toArray(), navigation.nearestWalkable(origin, 1).toArray());
  assert.deepEqual(origin.toArray(), before.toArray());
  assert.equal(navigation.nearestWalkable(origin, 0.4), null);
  assert.equal(navigation.nearestWalkable(new Vector3(), 1), null);
});

test('failed or blocked destinations never fall back to a path through walls', () => {
  const canWalk = radial => Math.abs(radial.x) > 0.015;
  const navigation = createStreetNavigation(canWalk);
  assert.deepEqual(navigation.findRoute(point(-2, 0), point(2, 0)), []);
  assert.deepEqual(navigation.findRoute(point(-2, 0), point(0, 0)), []);
});

test('interaction anchors leave room to approach and turn beside a shopfront', () => {
  const canWalk = radial => xy(radial)[0] >= 0.6;
  const navigation = createStreetNavigation(canWalk);
  const original = point(0.605, 0);
  assert.ok(canWalk(original), 'the old endpoint check would accept this edge point');
  const anchor = navigation.nearestWalkable(original, 1);
  assert.ok(anchor && anchor.distanceTo(original) > 0.001);
  const [x, y] = xy(anchor);
  for (const [dx, dy] of [[-0.1, 0], [0.1, 0], [0, -0.1], [0, 0.1]]) {
    assert.ok(canWalk(point(x + dx, y + dy)), 'a small turn or approach must not enter the shop wall');
  }
  assertSafe(point(2, 0), anchor, navigation.findRoute(point(2, 0), anchor), canWalk);
});

test('advancing courier reuses a safe route suffix without sharing mutable arrays', () => {
  let calls = 0;
  const canWalk = radial => {
    calls += 1;
    const [x, y] = xy(radial);
    return Math.abs(x) >= 0.8 || Math.abs(y) >= 1.4;
  };
  const navigation = createStreetNavigation(canWalk);
  const origin = point(-3, 0), destination = point(3, 0);
  const route = navigation.findRoute(origin, destination);
  const initialCalls = calls;
  const advance = new Vector3();
  const leg = greatCircleLeg(origin, route[0]);
  sampleLeg(leg, Math.min(0.4 / RADIUS, leg.angle), advance);
  route.length = 0;
  calls = 0;
  const next = navigation.findRoute(advance, destination);
  assert.ok(calls < initialCalls / 2, 'moving origins should not rebuild the grid');
  assertSafe(advance, destination, next, canWalk);
});
