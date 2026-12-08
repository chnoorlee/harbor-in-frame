import test from 'node:test';
import assert from 'node:assert/strict';
import { Group, Scene, Vector3 } from 'three';
import { createStreetLife, pedestrianClearance } from '../src/street-life.js';
import { normalAt, stops, RADIUS } from '../src/planet-map.js';
import { OPTIONAL_DISCOVERIES } from '../src/planet-story.js';
import { createPlanetWorld } from '../src/planet-world.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { createStreetNavigation } from '../src/street-navigation.js';
import { makeCast } from '../src/planet-characters.js';
import { BODY_HALF_WIDTH, BODY_HEIGHT, CAMERA_CLEARANCE, CAMERA_MIN_DISTANCE, CAMERA_NEAR,
  NAVIGATION_RADIUS, RESIDENT_OFFSET, CHARACTER_SCALE } from '../src/character-metrics.js';

function fixture(options = {}) {
  const actors = [];
  const scene = new Scene();
  const life = createStreetLife({ scene, groundRadius: () => 18.03, canWalk: () => true,
    makeCharacter: settings => {
      const actor = { root: new Group(), dimensions: { scale: settings.scale }, pose(step, idle, gesture, motion) { this.motion = { ...motion }; } };
      actor.root.scale.setScalar(settings.scale); actors.push(actor); return actor;
    }, ...options });
  return { life, actors, scene };
}

test('six pedestrians follow three named purpose routes with independent phases and pauses', () => {
  const { life, actors } = fixture();
  assert.equal(actors.length, 6);
  assert.equal(life.snapshot().routes.length, 3);
  const observedStates = new Set();
  for (let frame = 0; frame < 60 * 60; frame++) {
    life.update(1 / 60);
    if (frame % 30 === 0) life.snapshot().people.forEach(person => observedStates.add(person.state));
  }
  const snapshot = life.snapshot();
  assert.ok(snapshot.people.every(person => person.travelled > 1), 'every pedestrian must actually travel');
  assert.ok(observedStates.has('walking') && observedStates.has('waiting'));
  assert.ok(new Set(snapshot.people.map(person => person.phase)).size >= 5);
  assert.ok(snapshot.people.every(person => person.normal.every(Number.isFinite) && person.maximumFrameTravel < .02));
  assert.ok(snapshot.people.every(person => Math.abs(new Vector3(...person.normal).length() - 1) < 1e-8));
  assert.ok(snapshot.maxSearchesPerTick <= 1);
  assert.ok(snapshot.searchCount - snapshot.avoidanceSearchCount < 24, 'unchanged routes should be reused');
  assert.ok(snapshot.searchCount < 48, `including occupied-corner detours, got ${snapshot.searchCount} searches`);
  assert.ok(snapshot.cachedSegments > 0);
});

test('waiting and paths pause without a background backlog, then resume smoothly', () => {
  const { life } = fixture();
  for (let i = 0; i < 300; i++) life.update(1 / 60);
  const before = life.snapshot();
  for (let i = 0; i < 600; i++) life.update(1 / 60, { active: false });
  const paused = life.snapshot();
  assert.deepEqual(paused.people.map(person => person.normal), before.people.map(person => person.normal));
  assert.equal(paused.searchCount, before.searchCount);
  life.update(.25);
  const after = life.snapshot();
  assert.ok(after.people.every((person, i) => new Vector3(...person.normal).distanceTo(new Vector3(...paused.people[i].normal)) * 18 < .13));
});

test('solo portraits clear foreground pedestrians and restore them without resetting routes or positions', () => {
  const { life, actors } = fixture();
  for (let i = 0; i < 180; i++) life.update(1 / 60);
  const before = life.snapshot();
  for (let i = 0; i < 120; i++) life.update(1 / 60, { active: false, portrait: true });
  assert.ok(actors.every(actor => !actor.root.visible), 'no pedestrian can obscure the courier portrait');
  const paused = life.snapshot();
  assert.equal(paused.count, 6, 'portraits do not remove or recreate the crowd');
  assert.equal(paused.searchCount, before.searchCount);
  assert.deepEqual(paused.people.map(p => [p.normal, p.destination, p.routeIndex, p.arrivals]),
    before.people.map(p => [p.normal, p.destination, p.routeIndex, p.arrivals]));
  life.update(0, { active: false, portrait: false });
  assert.ok(actors.every(actor => actor.root.visible));
  assert.deepEqual(life.snapshot().people.map(p => p.normal), before.people.map(p => p.normal));
});

test('reduced motion reaches the skeletal motion strength without changing route travel', () => {
  const full = fixture(), reduced = fixture();
  for (let i = 0; i < 300; i++) { full.life.update(1 / 60); reduced.life.update(1 / 60, { motion: false }); }
  assert.deepEqual(reduced.life.snapshot().people.map(person => person.normal), full.life.snapshot().people.map(person => person.normal));
  assert.ok(full.actors.some(actor => actor.motion.strength > .05));
  full.actors.forEach((actor, i) => assert.ok(Math.abs(reduced.actors[i].motion.strength - actor.motion.strength * .28 / .59) < 1e-10));
});

test('player and deterministic peer right-of-way slow the approaching walker before contact', () => {
  const north = new Vector3(0, 1, 0), normal = new Vector3(0, 0, 1);
  const ahead = normal.clone().multiplyScalar(Math.cos(.4 / 18)).addScaledVector(north, Math.sin(.4 / 18));
  const a = pedestrianClearance({ id: 0, normal, heading: north, peers: [{ id: 1, normal: ahead }] });
  const b = pedestrianClearance({ id: 1, normal: ahead, heading: north.clone().negate(), peers: [{ id: 0, normal }] });
  assert.ok(b.speedScale < a.speedScale);
  assert.equal(b.side, 1);
  assert.equal(b.reason, 'neighbour-priority');
  const player = pedestrianClearance({ id: 0, normal, heading: north, playerNormal: ahead });
  assert.ok(player.speedScale < .5);
  assert.equal(player.reason, 'player');
});

test('a repeatedly delayed high-id resident gains right-of-way over a neighbour who has already arrived', () => {
  const heading = new Vector3(0, 1, 0), normal = new Vector3(0, 0, 1);
  const ahead = normal.clone().multiplyScalar(Math.cos(.4 / RADIUS)).addScaledVector(heading, Math.sin(.4 / RADIUS));
  const delayed = pedestrianClearance({ id: 5, normal, heading, lastArrivalAt: 12,
    peers: [{ id: 4, normal: ahead, lastArrivalAt: 35 }] });
  const recent = pedestrianClearance({ id: 4, normal: ahead, heading: heading.clone().negate(), lastArrivalAt: 35,
    peers: [{ id: 5, normal, lastArrivalAt: 12 }] });
  assert.ok(delayed.speedScale > recent.speedScale, 'completed trips must not leave the same lower-id resident permanently privileged');
  assert.equal(recent.reason, 'neighbour-priority');
  assert.equal(delayed.reason, 'personal-space');
});

test('reset clears destination-progress and recovery diagnostics as well as positions', () => {
  const { life } = fixture();
  for (let frame = 0; frame < 3600; frame++) life.update(1 / 60);
  assert.ok(life.snapshot().people.some(person => person.arrivals > 0));
  life.reset();
  for (const person of life.snapshot().people) {
    assert.equal(person.arrivals, 0);
    assert.equal(person.recoveries, 0);
    assert.equal(person.stalledFor, 0);
    assert.deepEqual(person.destinationsVisited, [person.id % 2]);
  }
});

test('protected quest spaces remain excluded from anchors and all subsequent positions', () => {
  const protectedNormal = normalAt(.5, -20);
  const { life } = fixture({ protectedZones: [{ normal: protectedNormal, radius: .55 }] });
  for (let i = 0; i < 1800; i++) {
    life.update(1 / 60);
    if (i % 30 === 0) assert.ok(life.snapshot().people.every(person =>
      Math.acos(Math.min(1, new Vector3(...person.normal).dot(protectedNormal))) * 18 >= .55 - 1e-6));
  }
});

test('disabling and re-enabling the crowd does not strand queued pedestrians forever', () => {
  const { life, actors } = fixture();
  for (let i = 0; i < 120; i++) life.update(1 / 60);
  for (let i = 0; i < 120; i++) life.update(1 / 60, { count: 0 });
  assert.ok(actors.every(actor => !actor.root.visible));
  for (let i = 0; i < 600; i++) life.update(1 / 60, { count: 6 });
  assert.ok(life.snapshot().people.every(person => person.travelled > .1));
});

function actualStreetFixture(runtimeProtected = false) {
  const scene = new Scene();
  const previousDocument = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }) };
  let world;
  try { world = createPlanetWorld(scene); }
  finally { if (previousDocument === undefined) delete globalThis.document; else globalThis.document = previousDocument; }
  const obstacles = createCameraObstacles(scene, { radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE });
  const foot = new Vector3();
  const collisionHeight = runtimeProtected ? makeCast()({ scale: CHARACTER_SCALE,
    coat: 0, hat: 0, pants: 0, skin: 0 }).dimensions.world.height * .94 : .64;
  const canOccupy = (normal, radius = .105) => world.canWalk(normal) && obstacles.canOccupy(
    foot.copy(normal).multiplyScalar(Math.max(world.surfaceRadius(normal) + .1, world.groundRadius(normal))),
    normal, { radius, height: collisionHeight });
  const canWalk = normal => canOccupy(normal);
  const protectedZones = [];
  if (runtimeProtected) {
    const solo = createCameraObstacles(scene, { radius: CAMERA_CLEARANCE, minDistance: CAMERA_NEAR,
      minThickness: .015, minFaceSize: .03, minLength: .25, ignoreInside: false });
    const standingProbe = new Vector3();
    const streets = createStreetNavigation(normal => canOccupy(normal, NAVIGATION_RADIUS));
    const standing = createStreetNavigation(normal => canOccupy(normal, NAVIGATION_RADIUS)
      && solo.canOccupy(standingProbe.copy(normal).multiplyScalar(world.groundRadius(normal)), normal,
        { radius: BODY_HALF_WIDTH, height: BODY_HEIGHT }));
    // Match runtime NPC/device reservations rather than testing an empty street.
    for (const stop of [...stops, ...OPTIONAL_DISCOVERIES].filter(stop => stop.person)) {
      const normal = normalAt(stop.lon, stop.lat);
      const east = new Vector3().crossVectors(new Vector3(0, 1, 0), normal).normalize();
      const angle = stops.includes(stop) ? RESIDENT_OFFSET : 0;
      const resident = normal.clone().multiplyScalar(Math.cos(angle)).addScaledVector(east, Math.sin(angle));
      resident.copy(standing.nearestWalkable(resident, 3) ?? streets.nearestWalkable(resident, 3) ?? resident);
      protectedZones.push({ normal: resident, radius: .46 });
      if (stop.id === 'pier' || stop.id === 'tram') {
        const forward = new Vector3(0, 1, 0).addScaledVector(resident, -resident.y).normalize().negate();
        const right = new Vector3().crossVectors(resident, forward).normalize();
        const beside = resident.clone().multiplyScalar(Math.cos(.56 / RADIUS)).addScaledVector(right, Math.sin(.56 / RADIUS));
        const approach = streets.nearestWalkable(beside, .8) ?? beside;
        protectedZones.push({ normal: standing.nearestWalkable(approach, .8) ?? approach, radius: .44 });
      }
    }
  }
  const life = createStreetLife({ scene, groundRadius: world.groundRadius, canWalk, protectedZones,
    makeCharacter: () => ({ root: new Group(), pose() {} }) });
  return { life, canWalk, protectedZones };
}

for (const { fps, runtimeProtected } of [{ fps: 30, runtimeProtected: false }, { fps: 60, runtimeProtected: true }, { fps: 120, runtimeProtected: true }]) {
  test(`all six residents make real destination progress in every minute of a six-minute actual-map run at ${fps} fps${runtimeProtected ? ' with NPC and device reservations' : ''}`, context => {
    const { life, canWalk, protectedZones } = actualStreetFixture(runtimeProtected);
    let windowStart = life.snapshot().people;
    let spans = Array(6).fill(0);
    const windows = [];
    const playerNormal = runtimeProtected ? new Vector3(.043057396729127936, -.3246442428452885, .9448556377427823).normalize() : null;
    const distance = (a, b) => Math.acos(Math.min(1, Math.max(-1, a.dot(b)))) * RADIUS;
    for (let frame = 0; frame < 360 * fps; frame++) {
      life.update(1 / fps, { playerNormal });
      if ((frame + 1) % fps === 0) for (const person of life.snapshot().people) {
        const normal = new Vector3(...person.normal);
        assert.ok(canWalk(normal), `resident ${person.id} left a walkable support at ${(frame + 1) / fps}s`);
        assert.ok(protectedZones.every(zone => distance(normal, zone.normal) >= zone.radius - 1e-6));
        spans[person.id] = Math.max(spans[person.id], distance(normal, new Vector3(...windowStart[person.id].normal)));
      }
      if ((frame + 1) % (60 * fps) === 0) {
        const people = life.snapshot().people;
        const arrivals = people.map((person, i) => person.arrivals - windowStart[i].arrivals);
        if (arrivals.some(value => value === 0)) context.diagnostic(JSON.stringify({ second: (frame + 1) / fps, spans,
          people: people.map(({ footSupport, ...person }) => person) }));
        for (const person of people) {
          assert.ok(arrivals[person.id] >= 1, `resident ${person.id} reached no destination during minute ${(frame + 1) / fps / 60}`);
          assert.ok(spans[person.id] > .6, `resident ${person.id} only shuffled near one location during minute ${(frame + 1) / fps / 60}`);
        }
        windows.push(arrivals); windowStart = people; spans = Array(6).fill(0);
      }
    }
    const snapshot = life.snapshot();
    assert.equal(snapshot.people.length, 6);
    assert.equal(snapshot.routes.length, 3);
    assert.equal(snapshot.maxSearchesPerTick, 1);
    assert.ok(snapshot.maximumExpandedNodes <= Math.max(...snapshot.routes.map(route => route.graphNodes)), 'searches cannot leave their prebuilt district graph');
    assert.ok(snapshot.routes.every(route => route.graphNodes < 1600));
    assert.ok(snapshot.people.every(person => person.destinationsVisited.length === 3), 'each resident must reach all three life-route destinations');
    assert.ok(snapshot.people.every(person => person.maximumFrameTravel <= .65 / fps), 'recoveries must walk, never teleport');
    context.diagnostic(`Arrivals per consecutive 60s window, IDs 0–5: ${JSON.stringify(windows)}. ${snapshot.searchCount} bounded queued searches including ${snapshot.avoidanceSearchCount} occupied-corner detours. Node geometry simulation, not rendered-frame timing.`);
  });
}
