import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Scene, Vector3, Raycaster } from 'three';
import { createPlanetWorld, surfaceRadius, canWalk } from '../src/planet-world.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { createFollowSolver } from '../src/follow-camera-solver.js';
import { createConversationCamera } from '../src/conversation-camera.js';
import { createStreetNavigation } from '../src/street-navigation.js';
import { normalAt, RADIUS, stops } from '../src/planet-map.js';
import { BODY_HEIGHT, BODY_HALF_WIDTH, CHARACTER_UNIT, CAMERA_CLEARANCE, CAMERA_NEAR,
  CAMERA_MIN_DISTANCE, RESIDENT_OFFSET } from '../src/character-metrics.js';

const originalDocument = globalThis.document;
globalThis.document = {createElement: () => ({getContext: () => ({fillRect() {}, strokeRect() {}, fillText() {}})})};
const scene = new Scene();
let world;
try { world = createPlanetWorld(scene); }
finally {
  if (originalDocument === undefined) delete globalThis.document;
  else globalThis.document = originalDocument;
}
scene.updateMatrixWorld(true);
const navigation = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
const fine = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_NEAR,
  minThickness: .015, minFaceSize: .03, minLength: .25, ignoreInside: false});
const opaqueMeshes = [], leaves = [];
scene.traverse(object => {
  if (!object.isMesh || !object.visible || !object.material?.isMeshToonMaterial || object.material.transparent) return;
  if (object.geometry.type === 'IcosahedronGeometry') leaves.push(object);
  if (/Box|Cylinder/.test(object.geometry.type)) opaqueMeshes.push(object);
});
const metadata = name => JSON.parse(readFileSync(new URL(`../docs/reviews/2026-12-07-baseline/${name}.json`, import.meta.url)));
const at = normal => normal.clone().multiplyScalar(world.groundRadius(normal));
const feet = new Vector3();
const safeStanding = normal => canWalk(normal) && fine.canOccupy(feet.copy(normal).multiplyScalar(world.groundRadius(normal)),
  normal, {radius: BODY_HALF_WIDTH, height: BODY_HEIGHT});

function geometryBlocks(eye, target, meshes = opaqueMeshes) {
  const ray = target.clone().sub(eye);
  return new Raycaster(eye, ray.clone().normalize(), 0, ray.length() * .995).intersectObjects(meshes, false);
}

function assertBodyClear(eye, actor, up) {
  const side = new Vector3().crossVectors(up, eye.clone().sub(actor)).normalize();
  for (const [height, halfWidth] of [[.25, .46], [1.1, .46], [1.95, .46]]) {
    for (const width of [-halfWidth, 0, halfWidth]) {
      const target = actor.clone().addScaledVector(up, height * CHARACTER_UNIT).addScaledVector(side, width * CHARACTER_UNIT);
      assert.equal(geometryBlocks(eye, target).length, 0, `real mesh obscures height ${height}, width ${width}`);
    }
  }
}

test('the captured thin-post camera is rejected and a clear street-level view is found', () => {
  const capture = metadata('05-tram-approach-occlusion');
  const normal = new Vector3(...capture.position), position = at(normal), forward = new Vector3(...capture.heading);
  const solver = createFollowSolver(fine);
  assert.equal(solver.isBodyVisible(new Vector3(...capture.camera.eye), position, normal), false);
  const pose = solver.solve({position, normal, forward, aspect: capture.camera.aspect});
  assert.equal(pose.clear, true);
  assert.equal(pose.elevation, .18, 'a thin post must not send the camera above the street');
  assertBodyClear(pose.eye, position, normal);
  assert.ok(fine.querySphere(position, 3).count < fine.count / 10, 'fine searches should inspect only nearby scenery');
});

test('the captured Zhou overlap is rejected; a safely placed pair keeps the original low dialogue angle', () => {
  const capture = metadata('04-dialogue-nearby');
  const normal = new Vector3(...capture.position), hero = at(normal), heading = new Vector3(...capture.heading);
  const oldResident = new Vector3(.046470488205966706, -.24078314926443584, .9694658161875536);
  const solver = createConversationCamera(navigation, {soloObstacles: fine});
  assert.equal(solver.sample({hero, other: at(oldResident), normal, heading, aspect: 16 / 9}).clear, false,
    'camera search must not label characters intersecting scenery as unobstructed');
  const hub = normalAt(stops[0].lon, stops[0].lat);
  const side = new Vector3().crossVectors(new Vector3(0, 1, 0), hub).normalize();
  const original = hub.clone().multiplyScalar(Math.cos(RESIDENT_OFFSET)).addScaledVector(side, Math.sin(RESIDENT_OFFSET));
  const resident = createStreetNavigation(safeStanding).nearestWalkable(original, 3);
  assert.ok(resident && safeStanding(resident));
  const approach = normalAt(2.609183273044691, -18.944022948523674);
  assert.ok(safeStanding(approach));
  assert.ok(approach.angleTo(resident) * RADIUS < 1.05, 'sample must remain within normal dialogue range');
  const approachHeading = resident.clone().addScaledVector(approach, -resident.dot(approach)).normalize();
  const pose = solver.sample({hero: at(approach), other: at(resident), normal: approach, heading: approachHeading, aspect: 16 / 9});
  assert.equal(pose.clear, true);
  assert.equal(pose.elevation, .13);
  assertBodyClear(pose.eye, at(approach), approach);
  assertBodyClear(pose.eye, at(resident), resident);
});

test('the captured tram entrance can see both signs through the preserved grove', () => {
  const capture = metadata('02-tram-entrance'), eye = new Vector3(...capture.camera.eye);
  const hub = normalAt(stops[1].lon, stops[1].lat);
  const east = new Vector3().crossVectors(new Vector3(0, 1, 0), hub).normalize();
  const south = new Vector3().crossVectors(east, hub);
  const station = hub.clone().multiplyScalar(RADIUS).addScaledVector(east, 1.02).addScaledVector(south, 2.47).normalize();
  east.crossVectors(new Vector3(0, 1, 0), station).normalize();
  south.crossVectors(east, station);
  for (const [x, height, z] of [[0, .98, .421], [-.5, .98, .421], [.5, .98, .421], [1.08, 1.31, -.16]]) {
    const sign = station.clone().multiplyScalar(surfaceRadius(station) + height).addScaledVector(east, x).addScaledVector(south, z);
    assert.equal(geometryBlocks(eye, sign, leaves).length, 0, 'station lettering must not disappear into a foreground crown');
  }
});
