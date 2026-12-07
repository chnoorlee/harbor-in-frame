import { STEP_HEIGHT, COLLISION_HEIGHT, COLLISION_RADIUS, NAVIGATION_RADIUS, CAMERA_CLEARANCE, CAMERA_MIN_DISTANCE, RESIDENT_OFFSET } from '../src/character-metrics.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { Scene, Vector3 } from 'three';
import { createPlanetWorld } from '../src/planet-world.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { createStreetNavigation } from '../src/street-navigation.js';
import { greatCircleLeg, sampleLeg } from '../src/harbour-navigation.js';
import { normalAt, RADIUS, stops } from '../src/planet-map.js';
import { FERRY_DOCKS, HARBOUR_SITES } from '../src/harbour-sites.js';
import { OPTIONAL_DISCOVERIES } from '../src/planet-story.js';
import { createFerryVoyage } from '../src/planet-ferry.js';

const scene = new Scene();
// Canvas lettering has no bearing on real geometry or its collision volumes.
globalThis.document = { createElement: () => ({ getContext: () => ({fillRect() {}, strokeRect() {}, fillText() {}}) }) };
const world = createPlanetWorld(scene);
delete globalThis.document;
const obstacles = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
const foot = new Vector3();
const walkable = radial => world.canWalk(radial) && obstacles.canOccupy(foot.copy(radial).multiplyScalar(Math.max(world.surfaceRadius(radial) + STEP_HEIGHT, world.groundRadius(radial))), radial, {radius: COLLISION_RADIUS, height: COLLISION_HEIGHT});
const navigation = createStreetNavigation(radial => world.canWalk(radial) && obstacles.canOccupy(foot.copy(radial).multiplyScalar(Math.max(world.surfaceRadius(radial) + STEP_HEIGHT, world.groundRadius(radial))), radial, {radius: NAVIGATION_RADIUS, height: COLLISION_HEIGHT}));
const sites = [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES];
const anchors = new Map(sites.map(site => {
  let radial = normalAt(site.lon, site.lat + (site.type === 'ferry' ? site.bank === 'island' ? -3.2 : 3.2 : 0));
  if (site.person && stops.includes(site)) {
    const side = new Vector3().crossVectors(new Vector3(0, 1, 0), radial).normalize();
    radial.multiplyScalar(Math.cos(RESIDENT_OFFSET)).addScaledVector(side, Math.sin(RESIDENT_OFFSET));
  }
  return [site.id, navigation.nearestWalkable(radial, site.person ? 3 : 3.5)];
}));

test('every story and landmark has a safe nearby interaction point outside buildings and canopies', () => {
  for (const site of sites) {
    const point = anchors.get(site.id);
    assert.ok(point && walkable(point), site.id + ' needs a clear interaction point');
    assert.ok(Math.acos(Math.min(1, point.dot(normalAt(site.lon, site.lat)))) * RADIUS <= 3.51);
  }
});

test('actual postal routes reach all six neighbours while avoiding static architecture', () => {
  const legs = [
    [normalAt(-8.6,-17.6), anchors.get('pier')],
    [anchors.get('pier'), anchors.get('tram')],
    [anchors.get('tram'), anchors.get('blue')],
    [anchors.get('blue'), anchors.get('central-pier')],
    [anchors.get('tsim-sha-tsui-pier'), anchors.get('market')],
    [anchors.get('market'), anchors.get('tsim-sha-tsui-pier')],
    [anchors.get('central-pier'), anchors.get('peak')],
    [anchors.get('peak'), anchors.get('lighthouse')],
  ];
  const sample = new Vector3();
  for (const [origin, goal] of legs) {
    const route = navigation.findRoute(origin, goal);
    assert.ok(route.length, `no route from ${origin.toArray()} to ${goal.toArray()}`);
    assert.ok(route.at(-1).distanceTo(goal) < 1e-6);
    let previous = origin;
    for (const point of route) {
      const leg = greatCircleLeg(previous, point);
      const count = Math.ceil(leg.angle * RADIUS / .06);
      for (let i = 1; i <= count; i++) {
        sampleLeg(leg, leg.angle * i / count, sample);
        assert.ok(walkable(sample), `route crosses a solid building or low roof at ${sample.toArray()} from ${origin.toArray()}`);
      }
      previous = point;
    }
  }
});

test('both ferries finish at safe accessible landings without a final position jump', () => {
  for (const from of FERRY_DOCKS) {
    const to = FERRY_DOCKS.find(dock => dock !== from);
    const fromLand = anchors.get(from.id), toLand = anchors.get(to.id);
    const voyage = createFerryVoyage(from, to, fromLand, world.groundRadius, {fromLand, toLand});
    let progress = 0, previous;
    for (let frame = 0; frame < 1200 && progress < 1; frame++) {
      progress = voyage.advance(1 / 60, false);
      const point = voyage.rider.normal.clone().multiplyScalar(world.groundRadius(voyage.rider.normal) + voyage.rider.lift);
      if (previous) assert.ok(point.distanceTo(previous) < .65);
      previous = point;
    }
    assert.equal(progress, 1);
    assert.ok(voyage.rider.normal.distanceTo(toLand) < 1e-8);
    assert.ok(walkable(voyage.landing));
  }
});
