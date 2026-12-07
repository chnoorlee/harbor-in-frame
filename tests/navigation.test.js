import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { RADIUS, normalAt, stops } from '../src/planet-map.js';
import { FERRY_DOCKS, HARBOUR_SITES } from '../src/harbour-sites.js';
import { OPTIONAL_DISCOVERIES } from '../src/planet-story.js';
import { canWalk, surfaceRadius } from '../src/planet-world.js';
import { findHarbourRoute, greatCircleLeg, sampleLeg } from '../src/harbour-navigation.js';

function assertWalkableRoute(origin, destination, label) {
  const route = findHarbourRoute(origin, destination, canWalk);
  assert.ok(route.length > 0, `${label}: no guidance`);
  assert.ok(route.at(-1).distanceTo(destination) < 1e-8, `${label}: wrong destination`);
  let start = origin;
  const point = new Vector3();
  for (const end of route) {
    const leg = greatCircleLeg(start, end);
    const count = Math.max(1, Math.ceil(leg.angle * RADIUS / 0.08));
    for (let i = 0; i <= count; i++) {
      sampleLeg(leg, leg.angle * i / count, point);
      assert.ok(canWalk(point), `${label}: guidance crosses unwalkable water at segment sample ${i}/${count}`);
      assert.ok(Math.abs(point.length() - 1) < 1e-8, `${label}: path left the sphere`);
    }
    start = end;
  }
}

test('spherical coordinates remain continuous across the meridian and at both poles', () => {
  assert.ok(normalAt(-29, -30.8).distanceTo(normalAt(331, -30.8)) < 1e-12);
  for (const lon of [-180, -90, 0, 90, 180, 331]) {
    for (const lat of [-90, -33.5, 0, 31.8, 90]) {
      const point = normalAt(lon, lat);
      assert.ok(Math.abs(point.length() - 1) < 1e-12);
      assert.ok(Number.isFinite(surfaceRadius(point)));
      assert.ok(surfaceRadius(point) >= RADIUS);
    }
  }
  const from = normalAt(0, 90);
  const leg = greatCircleLeg(from, from.clone());
  const point = new Vector3();
  const facing = new Vector3();
  sampleLeg(leg, 0, point, facing);
  assert.ok(point.distanceTo(from) < 1e-12);
  assert.ok(Math.abs(point.dot(facing)) < 1e-12);
});

test('spawn, all delivery points, side stories, and landmarks are reachable on foot', () => {
  const spawn = normalAt(-8.6, -17.6);
  assert.ok(canWalk(spawn), 'spawn must be on land');
  for (const place of [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES]) {
    assert.ok(canWalk(normalAt(place.lon, place.lat)), `${place.id}: interaction point is underwater`);
  }
  // The harbour itself is a barrier. Ferry crossings supply the two landings below.
  assert.equal(canWalk(normalAt(4, 0)), false);
  const byId = new Map([...stops, ...FERRY_DOCKS].map((place) => [place.id, normalAt(place.lon, place.lat)]));
  const legs = [
    ['spawn', 'pier'], ['pier', 'tram'], ['tram', 'blue'], ['blue', 'central-pier'],
    ['tsim-sha-tsui-pier', 'market'], ['market', 'tsim-sha-tsui-pier'],
    ['central-pier', 'peak'], ['peak', 'lighthouse'],
  ];
  byId.set('spawn', spawn);
  for (const [from, to] of legs) assertWalkableRoute(byId.get(from), byId.get(to), `${from} → ${to}`);
});

test('both banks offer safe guidance from their ferry landing to every landmark', () => {
  for (const place of HARBOUR_SITES) {
    const dock = FERRY_DOCKS.find(({ region }) => region === place.region);
    assertWalkableRoute(normalAt(dock.lon, dock.lat), normalAt(place.lon, place.lat), place.id);
  }
});

test('coastal route corners retain walking clearance when turning shortly before a waypoint', () => {
  const places = [...stops, ...HARBOUR_SITES];
  const point = new Vector3();
  const turnFrom = new Vector3();
  for (const place of places) {
    const dock = FERRY_DOCKS.find(({ bank }) => bank === (place.lat > 0 ? 'kowloon' : 'island'));
    const origin = normalAt(dock.lon, dock.lat);
    const route = [origin, ...findHarbourRoute(origin, normalAt(place.lon, place.lat), canWalk)];
    for (let index = 1; index < route.length - 1; index++) {
      const approach = greatCircleLeg(route[index - 1], route[index]);
      // Walking and guidance accept a small arrival radius at intermediate corners.
      // Check the resulting physical shortcut against the real coast, independently
      // of the runtime's camera, frame timing or movement implementation.
      sampleLeg(approach, Math.max(0, approach.angle - 0.35 / RADIUS), turnFrom);
      const shortcut = greatCircleLeg(turnFrom, route[index + 1]);
      const count = Math.max(1, Math.ceil(shortcut.angle * RADIUS / 0.08));
      for (let sample = 0; sample <= count; sample++) {
        sampleLeg(shortcut, shortcut.angle * sample / count, point);
        assert.ok(canWalk(point), `${place.id}: waypoint ${index} cuts into water within the turn tolerance`);
      }
    }
  }
});
