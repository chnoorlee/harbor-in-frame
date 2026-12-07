import { CHARACTER_UNIT, BODY_HEIGHT, BODY_HALF_WIDTH, STEP_HEIGHT, COLLISION_HEIGHT, NAVIGATION_RADIUS, CAMERA_NEAR, CAMERA_CLEARANCE, CAMERA_MIN_DISTANCE } from '../src/character-metrics.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Mesh, MeshToonMaterial, PerspectiveCamera, Quaternion, Scene, Vector3 } from 'three';
import { createFollowSolver } from '../src/follow-camera-solver.js';
import { createFollowPose, FOLLOW_ELEVATION, followVerticalOffset } from '../src/planet-camera.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { canWalk, createPlanetWorld, surfaceRadius } from '../src/planet-world.js';
import { createStreetNavigation } from '../src/street-navigation.js';
import { normalAt, stops, RADIUS } from '../src/planet-map.js';

function assertFramed(pose, position, normal, aspect) {
  const camera = new PerspectiveCamera(pose.fov, aspect, CAMERA_NEAR, 320);
  camera.position.copy(pose.eye);
  camera.quaternion.copy(pose.rotation);
  const framingZoom = 4.2 * CHARACTER_UNIT / pose.eye.distanceTo(pose.focus);
  const offset = followVerticalOffset({wide: aspect > 1 ? 1 : 0, zoom: framingZoom});
  camera.setViewOffset(aspect * 1000, 1000, 0, offset * 1000, aspect * 1000, 1000);
  camera.updateMatrixWorld();
  const side = new Vector3(1, 0, 0).applyQuaternion(pose.rotation);
  for (const height of [0, BODY_HEIGHT]) {
    for (const width of [-BODY_HALF_WIDTH, 0, BODY_HALF_WIDTH]) {
      const point = position.clone().addScaledVector(normal, height).addScaledVector(side, width).project(camera);
      assert.ok(Math.abs(point.y) < 0.95 && Math.abs(point.x) < 0.88, `courier clipped at height ${height}, width ${width}`);
      assert.ok(point.z > -1 && point.z < 1);
    }
  }
  assert.ok(pose.eye.toArray().every(Number.isFinite));
}

test('a wall behind the courier shifts the low camera to the side before lifting above the roof', () => {
  const scene = new Scene();
  const wall = new Mesh(new BoxGeometry(.8, 2, .4), new MeshToonMaterial());
  wall.position.set(0, 19, -1.05);
  scene.add(wall);
  const obstacles = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
  const solver = createFollowSolver(obstacles);
  const normal = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1), position = new Vector3(0, 18, 0);
  const before = forward.clone();
  const pose = solver.solve({position, normal, forward, aspect: 16 / 9, elevation: FOLLOW_ELEVATION});
  assert.ok(pose.clear, 'must find an unobstructed body and camera view');
  assert.equal(pose.elevation, FOLLOW_ELEVATION, 'a side view can retain the preferred low angle');
  assert.ok(Math.abs(pose.yaw) > 0.1 && Math.abs(pose.yaw) <= Math.PI / 2);
  assert.ok(before.equals(forward), 'camera search must not rotate the input movement basis');
  assertFramed(pose, position, normal, 16 / 9);
  const side = Math.sign(pose.yaw);
  const previousYaw = pose.yaw;
  for (const shift of [-0.0001, 0, 0.0001]) {
    position.x = shift;
    const next = solver.solve({position, normal, forward, aspect: 16 / 9, preferredYaw: previousYaw});
    assert.equal(Math.sign(next.yaw), side, 'small motion must not flip to the opposite side of a wall');
  }
});

test('a clear body centre cannot conceal a shoulder behind a foreground side wall', () => {
  const scene = new Scene();
  const wall = new Mesh(new BoxGeometry(.4, 1.2, .7), new MeshToonMaterial());
  wall.position.set(.34, 18.6, -.45);
  scene.add(wall);
  const obstacles = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
  const solver = createFollowSolver(obstacles);
  const position = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1);
  const options = {position, normal, forward, aspect: 16 / 9};
  const initial = createFollowPose().sample(options);
  for (const height of [.25, 1.05, 1.95]) {
    const point = position.clone().addScaledVector(normal, height * CHARACTER_UNIT);
    const ray = point.sub(initial.eye);
    assert.equal(obstacles.constrainDistance(initial.eye, ray, ray.length()), ray.length(), 'the old centre-only rays miss this wall');
  }
  assert.equal(solver.isBodyVisible(initial.eye, position, normal), false, 'the original camera hides the outer silhouette');
  const pose = solver.solve(options);
  assert.ok(pose.clear && solver.isBodyVisible(pose.eye, position, normal));
  assert.equal(pose.elevation, FOLLOW_ELEVATION);
  assertFramed(pose, position, normal, options.aspect);
});

test('a three-sided doorway can use the low front view instead of leaving the body behind a wall', () => {
  const scene = new Scene();
  for (const [x, z, width, depth] of [[0, -.55, 1.3, .2], [-.55, .1, .2, 1.4], [.55, .1, .2, 1.4]]) {
    const wall = new Mesh(new BoxGeometry(width, 1.5, depth), new MeshToonMaterial());
    wall.position.set(x, 18.75, z);
    scene.add(wall);
  }
  const obstacles = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
  const solver = createFollowSolver(obstacles);
  const position = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1);
  let previousYaw = 0;
  for (const shift of [0, -.0001, .0001]) {
    position.x = shift;
    const pose = solver.solve({position, normal, forward, aspect: 16 / 9, preferredYaw: previousYaw});
    assert.ok(pose.clear && solver.isBodyVisible(pose.eye, position, normal));
    assert.equal(pose.elevation, FOLLOW_ELEVATION, 'a clear front view keeps the camera at street level');
    assert.ok(Math.abs(pose.yaw) > Math.PI / 2, 'the original rear half-circle is fully blocked');
    if (previousYaw) {
      assert.equal(Math.sign(pose.yaw), Math.sign(previousYaw), 'small movement must not flip across the doorway');
      assert.ok(Math.abs(Math.atan2(Math.sin(pose.yaw - previousYaw), Math.cos(pose.yaw - previousYaw))) < .05,
        'a clear front view may ease toward the back without a sudden camera cut');
    }
    previousYaw = pose.yaw;
    assertFramed(pose, position, normal, 16 / 9);
  }
});

test('recovering from a compressed boom uses the framing floor before easing outward', () => {
  let blocked = true;
  const solver = createFollowSolver({constrainDistance: (_focus, _direction, distance) => blocked ? Math.min(CAMERA_MIN_DISTANCE, distance) : distance});
  for (const aspect of [16 / 9, 1, 390 / 844]) {
    for (const latitude of [-89.9, -20, 60, 89.9]) {
      const normal = normalAt(17, latitude);
      const position = normal.clone().multiplyScalar(RADIUS + 1);
      const forward = new Vector3(0, 1, 0).addScaledVector(normal, -normal.y).normalize();
      blocked = true;
      const compressed = solver.solve({position, normal, forward, aspect});
      assert.equal(compressed.clear, false);
      assert.ok(Number.isFinite(compressed.minDistance) && compressed.minDistance > 0);
      let boom = compressed.distance;
      blocked = false;
      const pose = solver.solve({position, normal, forward, aspect});
      assert.ok(pose.clear && pose.minDistance <= pose.distance);
      // The first outward interpolation step alone still sits inside the head.
      boom += (pose.distance - boom) * (1 - Math.exp(-3.5 / 60));
      assert.ok(boom < pose.minDistance);
      boom = Math.min(pose.distance, Math.max(pose.minDistance, boom));
      pose.eye.copy(pose.focus).addScaledVector(pose.back, boom);
      assertFramed(pose, position, normal, aspect);
    }
  }
});

test('manual orbit preserves the requested side and open areas return behind the courier', () => {
  const solver = createFollowSolver({constrainDistance: (_focus, _direction, distance) => distance});
  const position = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1);
  const pose = solver.solve({position, normal, forward, aspect: 1.5, manualOrbit: true, preferredYaw: 1.13});
  assert.equal(pose.yaw, 0);
  assert.equal(pose.elevation, FOLLOW_ELEVATION);
  assert.ok(pose.viewForward.equals(forward));
  let previousYaw = 1.13;
  for (let frame = 0; frame < 180; frame++) {
    const free = solver.solve({position, normal, forward, aspect:1.5, preferredYaw:previousYaw, delta:1 / 60});
    assert.ok(free.yaw >= 0 && free.yaw <= previousYaw, 'return smoothly on the same side');
    assert.ok(previousYaw - free.yaw < .03, 'leaving a wall must not cut directly to the rear camera');
    previousYaw = free.yaw;
  }
  assert.equal(previousYaw, 0, 'the previous avoidance side is not a permanent new orbit');
});

test('walking past a wall retains the safe side instead of jumping across sixty degrees', () => {
  const scene = new Scene();
  const wall = new Mesh(new BoxGeometry(.8, 2, .4), new MeshToonMaterial());
  wall.position.set(0, 19, -1.05);
  scene.add(wall);
  const solver = createFollowSolver(createCameraObstacles(scene, {radius:CAMERA_CLEARANCE, minDistance:CAMERA_MIN_DISTANCE}));
  const position = new Vector3(-1.5, 18, 0), normal = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1);
  let previousYaw = 0;
  for (let frame = 0; frame <= 300; frame++) {
    position.x = -1.5 + frame * .01;
    const pose = solver.solve({position, normal, forward, aspect:16 / 9, preferredYaw:previousYaw, delta:1 / 60});
    assert.ok(pose.clear && solver.isBodyVisible(pose.eye, position, normal));
    const turn = Math.abs(Math.atan2(Math.sin(pose.yaw - previousYaw), Math.cos(pose.yaw - previousYaw)));
    assert.ok(turn < .11, `a one-centimetre move changed the orbit by ${turn} radians`);
    if (previousYaw > .1) assert.ok(pose.yaw >= 0, 'a shorter angle on the other side must not override a safe continuous route');
    previousYaw = pose.yaw;
  }
  for (let frame = 0; frame < 180; frame++) {
    previousYaw = solver.solve({position, normal, forward, aspect:16 / 9, preferredYaw:previousYaw, delta:1 / 60}).yaw;
  }
  assert.equal(previousYaw, 0, 'once clear of the wall the orbit returns behind the courier');
});

test('low follow remains continuous across both poles without introducing roll', () => {
  const solver = createFollowSolver({constrainDistance: (_focus, _direction, distance) => distance});
  let normal = new Vector3(0, 0, 1), forward = new Vector3(0, 1, 0), previous;
  for (let i = 0; i <= 720; i++) {
    const next = new Vector3(0, Math.sin(i * Math.PI / 360), Math.cos(i * Math.PI / 360));
    forward.applyQuaternion(new Quaternion().setFromUnitVectors(normal, next));
    normal = next;
    const pose = solver.solve({position: normal.clone().multiplyScalar(RADIUS + 1), normal, forward});
    if (previous) assert.ok(previous.angleTo(pose.rotation) < 0.012);
    previous = pose.rotation.clone();
    assert.ok(Math.abs(pose.viewForward.dot(normal)) < 1e-8);
    assert.equal(pose.yaw, 0);
  }
});

test('the real harbour retains a low close view at the start and each delivery point', () => {
  const previousDocument = globalThis.document;
  globalThis.document = {createElement: () => ({getContext: () => ({fillRect() {}, strokeRect() {}, fillText() {}})})};
  const scene = new Scene();
  let world;
  try { world = createPlanetWorld(scene); }
  finally {
    if (previousDocument === undefined) delete globalThis.document;
    else globalThis.document = previousDocument;
  }
  const obstacles = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
  const feet = new Vector3();
  const navigation = createStreetNavigation(radial => canWalk(radial) && obstacles.canOccupy(feet.copy(radial).multiplyScalar(Math.max(surfaceRadius(radial) + STEP_HEIGHT, world.groundRadius(radial))), radial, {radius: NAVIGATION_RADIUS, height: COLLISION_HEIGHT}));
  const solver = createFollowSolver(obstacles);
  for (const stop of [{id: 'spawn', lon: -8.6, lat: -17.6}, ...stops]) {
    const normal = navigation.nearestWalkable(normalAt(stop.lon, stop.lat), 3.5);
    assert.ok(normal, `${stop.id}: needs a valid standing point`);
    const position = normal.clone().multiplyScalar(world.groundRadius(normal));
    const forward = stop.id === 'spawn' ? normalAt(stops[0].lon, stops[0].lat) : new Vector3(0, 1, 0);
    forward.addScaledVector(normal, -forward.dot(normal)).normalize();
    for (const aspect of [16 / 9, 390 / 844]) {
      const pose = solver.solve({position, normal, forward, aspect});
      assert.ok(pose.clear, `${stop.id}: camera or courier is hidden`);
      assert.ok(pose.elevation <= 0.48, `${stop.id}: camera unnecessarily climbed to ${pose.elevation}`);
      assert.ok(pose.distance <= (aspect < 1 ? 6.5 : 5.3) * CHARACTER_UNIT, `${stop.id}: view is not close enough`);
      assertFramed(pose, position, normal, aspect);
    }
  }
});
