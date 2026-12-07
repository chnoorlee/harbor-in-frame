import { CHARACTER_UNIT, BODY_HEIGHT, BODY_HALF_WIDTH, STEP_HEIGHT, COLLISION_HEIGHT, NAVIGATION_RADIUS, CAMERA_NEAR, CAMERA_CLEARANCE, CAMERA_MIN_DISTANCE, RESIDENT_OFFSET } from '../src/character-metrics.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, Mesh, MeshToonMaterial, PerspectiveCamera, Quaternion, Raycaster, Scene, Vector3 } from 'three';
import { createConversationCamera } from '../src/conversation-camera.js';
import { normalAt, stops, RADIUS } from '../src/planet-map.js';
import { createPlanetWorld, canWalk, surfaceRadius } from '../src/planet-world.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { createStreetNavigation } from '../src/street-navigation.js';

const openSpace = {constrainDistance: (_focus, _ray, distance) => distance};

const soloObstaclesFor = scene => createCameraObstacles(scene, {
  radius: CAMERA_CLEARANCE, minDistance: CAMERA_NEAR,
  minThickness: .015, minFaceSize: .03, minLength: .25, ignoreInside: false,
});

function cameraFor(pose, aspect) {
  const camera = new PerspectiveCamera(pose.fov, aspect, CAMERA_NEAR, 320);
  camera.position.copy(pose.eye);
  camera.quaternion.copy(pose.rotation);
  camera.setViewOffset(aspect * 1000, 1000, 0, 100, aspect * 1000, 1000);
  camera.updateMatrixWorld();
  return camera;
}

test('conversation shots frame both neighbours above the paper dialogue in landscape and portrait', () => {
  const solver = createConversationCamera(openSpace);
  for (const [lon, lat] of [[0, 0], [-9, -18], [144, -35], [28, 89.9], [-150, -89.9]]) {
    const normal = normalAt(lon, lat);
    const heading = new Vector3(1, 0, 0).addScaledVector(normal, -normal.x).normalize();
    const side = new Vector3().crossVectors(normal, heading).normalize();
    const hero = normal.clone().multiplyScalar(20);
    for (const spacing of [.8, 2, 4]) {
      const neighbourNormal = normal.clone().applyAxisAngle(side, spacing / 20);
      const other = neighbourNormal.clone().multiplyScalar(20);
      for (const aspect of [16 / 9, 1, 390 / 844]) {
        const pose = solver.sample({hero, other, normal, heading, aspect});
        const camera = cameraFor(pose, aspect);
        for (const [feet, up] of [[hero, normal], [other, neighbourNormal]]) {
          for (const height of [0, BODY_HEIGHT]) {
            const point = feet.clone().addScaledVector(up, height).project(camera);
            assert.ok(Math.abs(point.x) < .92, `${aspect}: actor leaves the horizontal frame`);
            assert.ok(point.y > -.42, `${aspect}: feet hidden under the dialogue card: ${point.y}`);
            assert.ok(point.y < .96, `${aspect}: head leaves the frame: ${point.y}`);
            assert.ok(point.z > -1 && point.z < 1);
          }
        }
      }
    }
  }
});

test('the opening monologue faces the courier and stays continuous over the poles', () => {
  const solver = createConversationCamera(openSpace);
  let normal = new Vector3(0, 0, 1);
  const heading = new Vector3(0, 1, 0);
  let previous;
  for (let i = 0; i <= 720; i++) {
    const next = new Vector3(0, Math.sin(i * Math.PI / 360), Math.cos(i * Math.PI / 360));
    heading.applyQuaternion(new Quaternion().setFromUnitVectors(normal, next));
    normal = next;
    const hero = normal.clone().multiplyScalar(20);
    const pose = solver.sample({hero, normal, heading, aspect: 16 / 9});
    const towardCamera = pose.eye.clone().sub(hero).addScaledVector(normal, -pose.eye.clone().sub(hero).dot(normal)).normalize();
    assert.ok(towardCamera.dot(heading) > .999, 'opening shot must see the face, not the mail bag');
    if (previous) assert.ok(previous.angleTo(pose.rotation) < .012, 'pole crossing must not flip the dialogue camera');
    previous = pose.rotation.clone();
    assert.ok(pose.eye.toArray().every(Number.isFinite));
  }
});

test('stationary portraits reuse the solved view but moving or resizing solves again', () => {
  let probes = 0;
  const solver = createConversationCamera({constrainDistance: (_focus, _ray, distance) => {probes++; return distance;}});
  const options = {hero:new Vector3(0, 18, 0), normal:new Vector3(0, 1, 0), heading:new Vector3(0, 0, 1), aspect:16 / 9};
  solver.sample(options);
  const first = probes;
  assert.ok(first > 0);
  for (let frame = 0; frame < 120; frame++) solver.sample(options);
  assert.equal(probes, first, 'the expensive small-prop table should be tested once for a stationary outfit view');
  solver.sample({...options, aspect:390 / 844});
  assert.ok(probes > first, 'rotating a phone must recompute full-body framing');
  const resized = probes;
  options.hero.x += .01;
  solver.sample(options);
  assert.ok(probes > resized, 'a moving actor must not retain a stale obstacle view');
});

test('an enclosed conversation keeps both complete bodies instead of accepting a cropped short boom', () => {
  const solver = createConversationCamera({constrainDistance: () => .8});
  const normal = normalAt(21, -18);
  const heading = new Vector3(1, 0, 0).addScaledVector(normal, -normal.x).normalize();
  const turn = new Vector3().crossVectors(normal, heading).normalize();
  const neighbourNormal = normal.clone().applyAxisAngle(turn, .13);
  const hero = normal.clone().multiplyScalar(20);
  const other = neighbourNormal.clone().multiplyScalar(20.6);
  const originalHero = hero.clone(), originalOther = other.clone(), originalHeading = heading.clone();
  for (const aspect of [16 / 9, 390 / 844]) {
    const pose = solver.sample({hero, other, normal, heading, aspect});
    assert.equal(pose.clear, false, 'an enclosed camera must not be reported as unobstructed');
    assert.ok(Number.isFinite(pose.minDistance) && pose.distance >= pose.minDistance);
    const camera = cameraFor(pose, aspect);
    for (const [base, up] of [[hero, normal], [other, neighbourNormal]]) {
      for (const height of [0, BODY_HEIGHT]) {
        const point = base.clone().addScaledVector(up, height).project(camera);
        assert.ok(Math.abs(point.x) < .92 && point.y > -.42 && point.y < .96);
      }
    }
  }
  assert.ok(hero.equals(originalHero) && other.equals(originalOther) && heading.equals(originalHeading));
});

test('the actual market and hillside conversations cannot squeeze the camera inside the people', () => {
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
  const streets = createStreetNavigation(radial => canWalk(radial)
    && obstacles.canOccupy(feet.copy(radial).multiplyScalar(Math.max(surfaceRadius(radial) + STEP_HEIGHT, world.groundRadius(radial))), radial, {radius: NAVIGATION_RADIUS, height: COLLISION_HEIGHT}));
  const solver = createConversationCamera(obstacles);
  for (const stop of stops) {
    const radial = normalAt(stop.lon, stop.lat);
    const normal = streets.nearestWalkable(radial, 3.5);
    const side = new Vector3().crossVectors(new Vector3(0, 1, 0), radial).normalize();
    const resident = radial.clone().multiplyScalar(Math.cos(RESIDENT_OFFSET)).addScaledVector(side, Math.sin(RESIDENT_OFFSET));
    resident.copy(streets.nearestWalkable(resident, 3) ?? resident);
    const hero = normal.clone().multiplyScalar(world.groundRadius(normal));
    const other = resident.clone().multiplyScalar(world.groundRadius(resident));
    const heading = resident.clone().addScaledVector(normal, -resident.dot(normal)).normalize();
    for (const aspect of [16 / 9, 390 / 844]) {
      const pose = solver.sample({hero, other, normal, heading, aspect});
      assert.equal(pose.clear, true, `${stop.id}: a fully framed unobstructed conversation must be available`);
      assert.ok(pose.distance >= pose.minDistance, `${stop.id}: collision squeezed the boom below its framing limit`);
      const camera = cameraFor(pose, aspect);
      for (const [base, up] of [[hero, normal], [other, resident]]) {
        for (const lift of [0, BODY_HEIGHT]) {
          const point = base.clone().addScaledVector(up, lift).project(camera);
          assert.ok(Math.abs(point.x) < .92, `${stop.id}: side of person cropped at aspect ${aspect}`);
          assert.ok(point.y > -.95 && point.y < .95,
            `${stop.id}: body cropped at aspect ${aspect}, lift ${lift}, NDC y ${point.y}`);
        }
      }
    }
  }
});

test('a wardrobe view cannot put its eye inside the small green letterbox', () => {
  const normal = new Vector3(0, 1, 0), heading = new Vector3(0, 0, 1), hero = new Vector3(0, 18, 0);
  const options = {hero, normal, heading, aspect: 16 / 9};
  const oldPose = createConversationCamera(openSpace).sample(options);
  const scene = new Scene();
  // Match the actual street letterbox body, which is below navigation's
  // minimum building size and can nevertheless fill a nearby camera view.
  const letterbox = new Mesh(new BoxGeometry(.32, .64, .29), new MeshToonMaterial({color: '#326b57'}));
  letterbox.position.copy(oldPose.eye);
  scene.add(letterbox);
  const obstacles = createCameraObstacles(scene, {radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE});
  const soloObstacles = soloObstaclesFor(scene);
  assert.equal(obstacles.count, 0, 'the fix must not widen the walking collision table');
  assert.equal(soloObstacles.count, 1);
  assert.equal(soloObstacles.constrainDistance(oldPose.eye, heading, 1), 0, 'an eye inside a mailbox must be rejected');
  const pose = createConversationCamera(obstacles, {soloObstacles}).sample(options);
  assert.ok(pose.clear);
  assert.equal(pose.elevation, .13, 'a nearby unobstructed angle keeps the low portrait view');
  assert.ok(Math.abs(pose.yaw - oldPose.yaw) > .1);
  const side = new Vector3().crossVectors(normal, pose.eye.clone().sub(hero)).normalize();
  const raycaster = new Raycaster();
  for (const height of [0, BODY_HEIGHT * .5, BODY_HEIGHT]) for (const width of [-BODY_HALF_WIDTH, 0, BODY_HALF_WIDTH]) {
    const point = hero.clone().addScaledVector(normal, height).addScaledVector(side, width);
    raycaster.set(pose.eye, point.clone().sub(pose.eye).normalize());
    raycaster.far = pose.eye.distanceTo(point);
    assert.equal(raycaster.intersectObject(letterbox).length, 0, 'real letterbox triangles must not hide feet, torso or head');
  }
});

test('a wardrobe view rises slightly over a low counter before turning behind the courier', () => {
  const scene = new Scene();
  for (const yaw of [-1.2, -.6, 0, .6, 1.2]) {
    const counter = new Mesh(new BoxGeometry(.59, .35, .12), new MeshToonMaterial());
    counter.position.set(Math.sin(yaw) * .72, 18.175, Math.cos(yaw) * .72);
    counter.rotation.y = yaw;
    scene.add(counter);
  }
  const obstacles = soloObstaclesFor(scene);
  const solver = createConversationCamera(obstacles);
  const hero = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0), heading = new Vector3(0, 0, 1);
  const raycaster = new Raycaster();
  for (const aspect of [16 / 9, 390 / 844]) {
    const pose = solver.sample({hero, normal, heading, aspect});
    const facingEye = pose.eye.clone().sub(hero).addScaledVector(normal, -pose.eye.clone().sub(hero).dot(normal)).normalize();
    assert.ok(pose.clear && facingEye.dot(heading) > .9, 'the portrait must show the face, not the mailbag');
    assert.ok(pose.elevation > .13 && pose.elevation <= .58, 'a modest rise is sufficient above this counter');
    for (const height of [0, BODY_HEIGHT * .5, BODY_HEIGHT]) {
      const target = hero.clone().addScaledVector(normal, height);
      raycaster.set(pose.eye, target.clone().sub(pose.eye).normalize());
      raycaster.far = pose.eye.distanceTo(target);
      assert.equal(raycaster.intersectObjects(scene.children).length, 0, 'counter geometry must not hide the whole-body portrait');
    }
  }
});

test('wardrobe portraits keep the full silhouette clear along the actual pier approach in either orientation', () => {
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
  const soloObstacles = soloObstaclesFor(scene);
  const feet = new Vector3();
  const walkable = radial => canWalk(radial)
    && obstacles.canOccupy(feet.copy(radial).multiplyScalar(Math.max(surfaceRadius(radial) + STEP_HEIGHT, world.groundRadius(radial))), radial, {radius: NAVIGATION_RADIUS, height: COLLISION_HEIGHT});
  const streets = createStreetNavigation(walkable);
  const start = streets.nearestWalkable(normalAt(-8.6, -17.6), 3.5);
  const radial = normalAt(stops[0].lon, stops[0].lat);
  const residentSide = new Vector3().crossVectors(new Vector3(0, 1, 0), radial).normalize();
  const resident = radial.clone().multiplyScalar(Math.cos(RESIDENT_OFFSET)).addScaledVector(residentSide, Math.sin(RESIDENT_OFFSET));
  resident.copy(streets.nearestWalkable(resident, 3) ?? resident);
  const forward = resident.clone().addScaledVector(start, -resident.dot(start)).normalize();
  const solver = createConversationCamera(obstacles, {soloObstacles});
  const north = new Vector3(0, 1, 0).addScaledVector(start, -start.y).normalize();
  let checked = 0;
  for (const route of [forward, north]) for (const distance of [0, .7, 1.1, 1.3, 1.4, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4]) {
    const normal = start.clone().multiplyScalar(Math.cos(distance / RADIUS)).addScaledVector(route, Math.sin(distance / RADIUS)).normalize();
    if (!walkable(normal)) continue;
    const hero = normal.clone().multiplyScalar(world.groundRadius(normal));
    for (const yaw of [-Math.PI, -2, -1, 0, 1, 2]) for (const aspect of [16 / 9, 390 / 844]) {
      const heading = route.clone().addScaledVector(normal, -route.dot(normal)).normalize().applyAxisAngle(normal, yaw);
      const pose = solver.sample({hero, normal, heading, aspect});
      checked++;
      assert.ok(pose.clear, `${distance} / ${yaw} / ${aspect}: needs an unobstructed wardrobe view`);
      const side = new Vector3().crossVectors(normal, pose.eye.clone().sub(hero)).normalize();
      for (const height of [.02, .25, 1.1, 1.95]) for (const width of (height < .1 ? [-.08, 0, .08] : [-BODY_HALF_WIDTH, 0, BODY_HALF_WIDTH])) {
        const point = hero.clone().addScaledVector(normal, height * CHARACTER_UNIT).addScaledVector(side, width);
        const ray = point.clone().sub(pose.eye), span = ray.length();
        assert.ok(soloObstacles.constrainSightline(pose.eye, ray, span) >= span * .995, `${distance} / ${yaw} / ${aspect}: a lower leg or shoulder is obscured`);
      }
      const camera = cameraFor(pose, aspect);
      for (const height of [0, BODY_HEIGHT]) {
        const point = hero.clone().addScaledVector(normal, height).project(camera);
        assert.ok(Math.abs(point.x) < .92 && point.y > -.42 && point.y < .96, 'the full courier must remain above the panel');
      }
    }
  }
  assert.ok(checked >= 180, 'cover both the postie route and the northern deck/pavilion approach');
});
