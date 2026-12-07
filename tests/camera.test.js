import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera, Quaternion, Scene, Vector3 } from 'three';
import { createFollowPose, MIN_ELEVATION, MAX_ELEVATION, visibleAboveGlobe } from '../src/planet-camera.js';
import { normalAt, RADIUS, stops } from '../src/planet-map.js';
import { createPlanetWorld, surfaceRadius } from '../src/planet-world.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { createFerryVoyage } from '../src/planet-ferry.js';
import { FERRY_DOCKS } from '../src/harbour-sites.js';

test('close follow keeps the whole courier in frame at harbour stops, hills and portrait sizes', () => {
  const rig = createFollowPose();
  for (const { lon, lat } of [...stops, {lon: 0, lat: 89.99}, {lon: 0, lat: -89.99}]) {
    const normal = normalAt(lon, lat);
    const forward = new Vector3(0, 1, 0).addScaledVector(normal, -normal.y).normalize();
    const position = normal.clone().multiplyScalar(surfaceRadius(normal));
    for (const aspect of [16 / 9, 1, 390 / 844]) {
      for (const zoom of [0.72, 1, 1.32]) {
        for (const elevation of [MIN_ELEVATION, 0.44, MAX_ELEVATION]) {
          const pose = rig.sample({position, normal, forward, aspect, zoom, elevation});
          const camera = new PerspectiveCamera(pose.fov, aspect, 0.12, 320);
          camera.position.copy(pose.eye);
          camera.quaternion.copy(pose.rotation);
          camera.updateMatrixWorld();
          for (const height of [0, 2.1]) {
            const projected = position.clone().addScaledVector(normal, height).project(camera);
            assert.ok(Math.abs(projected.x) < 0.75 && Math.abs(projected.y) < 0.85, `courier clipped at ${lon},${lat}, ${aspect}, ${zoom}, ${elevation}`);
            assert.ok(projected.z > -1 && projected.z < 1);
          }
          assert.ok(pose.eye.length() > surfaceRadius(pose.eye.clone().normalize()) + 0.4);
        }
      }
    }
  }
});

test('parallel transported camera is continuous across both poles and the longitude seam', () => {
  const rig = createFollowPose();
  let normal = new Vector3(0, 0, 1);
  let forward = new Vector3(0, 1, 0);
  let previous;
  for (let i = 0; i <= 720; i += 1) {
    const next = new Vector3(0, Math.sin(i * Math.PI / 360), Math.cos(i * Math.PI / 360));
    forward.applyQuaternion(new Quaternion().setFromUnitVectors(normal, next)).normalize();
    normal = next;
    const pose = rig.sample({position: normal.clone().multiplyScalar(RADIUS + 1), normal, forward});
    if (previous) assert.ok(previous.angleTo(pose.rotation) < 0.012, 'no polar camera flip');
    previous = pose.rotation.clone();
  }
});

test('close camera marker visibility rejects the far side of the globe', () => {
  const eye = new Vector3(0, 4, 24);
  assert.ok(visibleAboveGlobe(eye, new Vector3(0, 0, 20.4), RADIUS));
  assert.equal(visibleAboveGlobe(eye, new Vector3(0, 0, -20.4), RADIUS), false);
  assert.equal(visibleAboveGlobe(eye, new Vector3(0, -20.4, 0), RADIUS), false);
});

function realWorldObstacles() {
  const previous = globalThis.document;
  // Only the lettering painted onto shop signs needs a DOM canvas. Keep the
  // actual building geometry, instance transforms and collision filters intact.
  globalThis.document = {
    createElement: () => ({ getContext: () => ({ fillRect() {}, strokeRect() {}, fillText() {} }) }),
  };
  try {
    const scene = new Scene();
    createPlanetWorld(scene);
    return createCameraObstacles(scene);
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
}

test('raising the real-world camera clears both the boom and the courier behind nearby roofs', () => {
  const obstacles = realWorldObstacles();
  const rig = createFollowPose();
  for (const site of [
    { name: 'spawn', lon: -8.6, lat: -17.6, elevation: 0.9 },
    { name: 'blue house', lon: 49, lat: -25.5, elevation: 1.42 },
  ]) {
    const normal = normalAt(site.lon, site.lat);
    const forward = new Vector3(0, 1, 0).addScaledVector(normal, -normal.y).normalize();
    const position = normal.clone().multiplyScalar(surfaceRadius(normal));
    for (const aspect of [16 / 9, 390 / 844]) {
      const low = rig.sample({ position, normal, forward, aspect, elevation: 0.34 });
      const knee = position.clone().addScaledVector(normal, 0.35);
      const lowSightline = low.eye.clone().sub(knee);
      assert.ok(obstacles.constrainDistance(knee, lowSightline, lowSightline.length()) < lowSightline.length() - 0.1,
        `${site.name}: this regression needs a real foreground obstruction`);

      const raised = rig.sample({ position, normal, forward, aspect, elevation: site.elevation });
      assert.ok(obstacles.constrainDistance(raised.focus, raised.back, raised.distance) >= raised.distance - 1e-6,
        `${site.name}: raising the view must retain the full follow distance`);
      for (const height of [0.15, 0.35, 1.18, 2.1]) {
        const point = position.clone().addScaledVector(normal, height);
        const sightline = raised.eye.clone().sub(point);
        assert.ok(obstacles.constrainDistance(point, sightline, sightline.length()) >= sightline.length() - 1e-6,
          `${site.name}: the courier remains hidden at height ${height}, aspect ${aspect}`);
      }
    }
  }
});

test('ferry follow frames the full courier on both gangways and returns to the real landing', () => {
  const rig = createFollowPose();
  for (const from of FERRY_DOCKS) {
    const to = FERRY_DOCKS.find(dock => dock.id !== from.id);
    const voyage = createFerryVoyage(from, to, normalAt(from.lon, from.lat), surfaceRadius);
    let progress = 0;
    let samples = 0;
    do {
      progress = voyage.advance(0.04, true);
      samples++;
      const { normal, heading, lift } = voyage.rider;
      const position = normal.clone().multiplyScalar(surfaceRadius(normal) + lift);
      for (const aspect of [16 / 9, 390 / 844]) {
        const pose = rig.sample({ position, normal, forward: heading, aspect, ferry: 1, elevation: 0.65 });
        const camera = new PerspectiveCamera(pose.fov, aspect, 0.12, 320);
        camera.position.copy(pose.eye);
        camera.quaternion.copy(pose.rotation);
        camera.updateMatrixWorld();
        for (const height of [0, 2.1]) {
          const projected = position.clone().addScaledVector(normal, height).project(camera);
          assert.ok(Math.abs(projected.x) < 0.75 && Math.abs(projected.y) < 0.85,
            `${from.id}: passenger clipped at crossing progress ${progress}`);
          assert.ok(projected.z > -1 && projected.z < 1);
        }
        assert.ok(pose.eye.length() > surfaceRadius(pose.eye.clone().normalize()) + 0.4,
          `${from.id}: camera entered the harbour terrain`);
      }
      assert.ok(samples < 300, 'ferry must finish within its expected duration');
    } while (progress < 1);
    assert.ok(voyage.rider.normal.distanceTo(normalAt(to.lon, to.lat)) < 1e-8);
    assert.ok(Math.abs(voyage.rider.lift) < 1e-8, 'camera follows the passenger back down to the landing');
  }
});
