import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, CylinderGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh,
  MeshStandardMaterial, MeshToonMaterial, Scene, SphereGeometry, Vector3 } from 'three';
import { createCameraObstacles } from '../src/camera-obstacles.js';

const forward = new Vector3(0, 0, 1);
const origin = new Vector3();
const material = new MeshToonMaterial();

test('local camera queries retain nearby geometry and leave global occupancy untouched', () => {
  const scene = new Scene();
  building(scene, [0, 0, 2]);
  building(scene, [40, 0, 0]);
  const obstacles = createCameraObstacles(scene);
  const local = obstacles.querySphere(origin, 4);
  assert.equal(local.count, 1);
  assert.equal(obstacles.count, 2);
  assert.equal(local.constrainDistance(origin, forward, 4), obstacles.constrainDistance(origin, forward, 4));
  assert.equal(local.constrainSightline(origin, forward, 4), obstacles.constrainSightline(origin, forward, 4));
  assert.equal(obstacles.canOccupy(new Vector3(40, -1, 0), new Vector3(0, 1, 0)), false);
});

function building(scene, position, size = [2, 3, 2]) {
  const mesh = new Mesh(new BoxGeometry(...size), material);
  mesh.position.set(...position);
  scene.add(mesh);
  return mesh;
}

test('camera boom stops outside an opaque building with clearance and ignores geometry behind it', () => {
  const scene = new Scene();
  building(scene, [0, 0, 5]);
  building(scene, [0, 0, -2]);
  const obstacles = createCameraObstacles(scene);
  assert.equal(obstacles.count, 2);
  assert.ok(Math.abs(obstacles.constrainDistance(origin, forward, 10) - 3.72) < 1e-8);
  assert.equal(obstacles.constrainDistance(origin, forward, 2), 2);
  assert.equal(obstacles.constrainDistance(new Vector3(5, 0, 0), forward, 10), 10);
  assert.ok(Math.abs(obstacles.constrainDistance(origin, new Vector3(0, 0, 3), 10) - 3.72) < 1e-8);
});

test('oriented bounds retain the clear space in front of a rotated wall', () => {
  const scene = new Scene();
  const mesh = building(scene, [0, 0, 7], [8, 2, 0.8]);
  mesh.rotation.y = Math.PI / 4;
  const obstacles = createCameraObstacles(scene, { radius: 0 });
  const distance = obstacles.constrainDistance(new Vector3(-2.5, 0, 0), forward, 12);
  assert.ok(Math.abs(distance - (9.5 - 0.4 * Math.SQRT2)) < 1e-6,
    'a world axis-aligned box would incorrectly shorten the boom to about 3.89');
});

test('instance transforms include parent transforms and nonuniform scale without changing geometry', () => {
  const scene = new Scene();
  const parent = new Group();
  parent.position.x = 4;
  scene.add(parent);
  const geometry = new BoxGeometry(1, 1, 1);
  const instances = new InstancedMesh(geometry, new MeshStandardMaterial(), 2);
  const matrix = new Matrix4().makeScale(2, 3, 2).setPosition(0, 0, 6);
  instances.setMatrixAt(0, matrix);
  instances.setMatrixAt(1, new Matrix4().makeTranslation(0, 0, 12));
  parent.add(instances);
  const obstacles = createCameraObstacles(scene);
  assert.equal(obstacles.count, 2);
  assert.ok(Math.abs(obstacles.constrainDistance(new Vector3(4, 0, 0), forward, 15) - 4.72) < 1e-8);
  assert.equal(geometry.boundingBox.min.z, -0.5, 'clearance must not enlarge the shared source geometry');
});

test('spherical building rotation and reflected scale retain clearance in world-distance units', () => {
  const scene = new Scene();
  const mesh = building(scene, [12, -7, 18]);
  mesh.quaternion.setFromAxisAngle(new Vector3(1, 2, 3).normalize(), 1.17);
  mesh.scale.set(-1.2, 2, 3);
  const obstacles = createCameraObstacles(scene);
  const focus = new Vector3(0, 0, -4).applyMatrix4(mesh.matrixWorld);
  const direction = forward.clone().applyQuaternion(mesh.quaternion);
  const distance = obstacles.constrainDistance(focus, direction, 15);
  assert.ok(Math.abs(distance - 8.72) < 1e-8,
    'three local units before the front face become nine world units, minus camera clearance');
});

test('small ornaments, foliage, transparent halos and opted-out animated groups do not obstruct', () => {
  const scene = new Scene();
  building(scene, [0, 0, 2], [0.1, 4, 0.1]);
  building(scene, [0, 0, 2], [0.5, 0.5, 0.5]);
  const foliage = new Mesh(new IcosahedronGeometry(2), material);
  const tree = new Mesh(new CylinderGeometry(0.5, 1, 2, 8), material);
  const globe = new Mesh(new SphereGeometry(18), new MeshStandardMaterial());
  const halo = building(scene, [0, 0, 4]);
  halo.material = new MeshToonMaterial({ transparent: true, opacity: 0.8 });
  const moving = new Group();
  moving.userData.cameraObstacle = false;
  building(moving, [0, 0, 3]);
  scene.add(foliage, tree, globe, moving);
  const obstacles = createCameraObstacles(scene);
  assert.equal(obstacles.count, 0);
  assert.equal(obstacles.constrainDistance(origin, forward, 8), 8);
});

test('a focus inside a building can leave it while the next obstruction still limits the boom', () => {
  const scene = new Scene();
  building(scene, [0, 0, 0]);
  building(scene, [0, 0, 6]);
  const obstacles = createCameraObstacles(scene);
  assert.ok(Math.abs(obstacles.constrainDistance(origin, forward, 10) - 4.72) < 1e-8);
  assert.equal(obstacles.constrainDistance(origin, forward, 0.3), 0.3);
  assert.equal(obstacles.constrainDistance(origin, new Vector3(), 10), 10);
  assert.equal(obstacles.constrainDistance(origin, forward, 0), 0);
});

test('a look-ahead target may leave clearance padding but cannot travel through the actual wall', () => {
  const scene = new Scene();
  building(scene, [0, 0, 2.1]);
  building(scene, [6, 0, 1]);
  const obstacles = createCameraObstacles(scene);
  // The target is 0.1 units outside the first building but inside the 0.28
  // clearance shell. Moving along the facade can leave this initial overlap.
  const focus = new Vector3(0, 0, 1);
  const distance = obstacles.constrainDistance(focus, new Vector3(1, 0, 0), 10);
  assert.ok(Math.abs(distance - 4.72) < 1e-8);
  assert.equal(obstacles.constrainDistance(focus, forward, 10), 0.8,
    'initial padding overlap must not let a ray pass through the solid building');
});

test('occupancy rejects a player inside a solid or brushing its wall, without the camera inside exemption', () => {
  const scene = new Scene();
  building(scene, [0, 1.5, 0]);
  const obstacles = createCameraObstacles(scene);
  const up = new Vector3(0, 1, 0);
  assert.equal(obstacles.canOccupy(origin, up), false);
  assert.equal(obstacles.canOccupy(new Vector3(1.2, 0, 0), up), false);
  assert.equal(obstacles.canOccupy(new Vector3(1.4, 0, 0), up), true);
  assert.equal(obstacles.canOccupy(new Vector3(1.4, 0, 0), up, { radius: 0.5 }), false);
});

test('capsule occupancy detects a low canopy across its middle but permits adequate overhead clearance', () => {
  const lowScene = new Scene();
  building(lowScene, [0, 1.05, 0], [3, 0.12, 2]);
  const highScene = new Scene();
  building(highScene, [0, 2.1, 0], [3, 0.12, 2]);
  const up = new Vector3(0, 1, 0);
  assert.equal(createCameraObstacles(lowScene).canOccupy(origin, up), false);
  assert.equal(createCameraObstacles(highScene).canOccupy(origin, up), true);
});

test('a capsule may touch the ground and stand above a low plinth without ignoring overhead geometry', () => {
  const scene = new Scene();
  building(scene, [0, -0.1, 0], [4, 0.2, 4]);
  const up = new Vector3(0, 1, 0);
  assert.equal(createCameraObstacles(scene).canOccupy(origin, up), true);
  building(scene, [0, 0.1, 0], [2, 0.2, 2]);
  const obstacles = createCameraObstacles(scene);
  assert.equal(obstacles.canOccupy(origin, up), false, 'penetrating a platform is not treated as empty space');
  assert.equal(obstacles.canOccupy(new Vector3(0, 0.22, 0), up), true);
});

test('occupancy follows rotated spherical buildings and nonuniform scale', () => {
  const scene = new Scene();
  const mesh = building(scene, [3, 8, -6]);
  mesh.quaternion.setFromAxisAngle(new Vector3(2, -1, 4).normalize(), 0.8);
  mesh.scale.set(0.8, 1.4, 2);
  const obstacles = createCameraObstacles(scene);
  const up = new Vector3(0, 1, 0).applyQuaternion(mesh.quaternion);
  const point = (x) => new Vector3(x, -1.5, 0).applyMatrix4(mesh.matrixWorld);
  assert.equal(obstacles.canOccupy(point(0), up), false);
  assert.equal(obstacles.canOccupy(point(1.2), up), false);
  assert.equal(obstacles.canOccupy(point(1.5), up), true);
});

test('portrait sightlines see a thin railing without treating the standing deck as a foot obstruction', () => {
  const scene = new Scene();
  building(scene, [0, -.05, 0], [2, .1, 2]);
  building(scene, [0, .4, .5], [1.1, .035, .035]);
  const obstacles = createCameraObstacles(scene, {
    radius:.065, minDistance:.035, minThickness:.015, minFaceSize:.03, minLength:.25, ignoreInside:false,
  });
  const eye = new Vector3(0, .7, 1), foot = new Vector3(0, .005, 0);
  const footRay = foot.clone().sub(eye), footDistance = footRay.length();
  assert.equal(obstacles.constrainSightline(eye, footRay, footDistance), footDistance,
    'a visible shoe touching its deck is not hidden by imaginary collision padding');
  const shin = new Vector3(0, .1, 0), shinRay = shin.clone().sub(eye), shinDistance = shinRay.length();
  assert.ok(obstacles.constrainSightline(eye, shinRay, shinDistance) < shinDistance * .6,
    'a rail thinner than the walking-collision cutoff still blocks a shin');
  assert.equal(obstacles.constrainSightline(new Vector3(0, .4, .5), forward, 1), 0,
    'a portrait eye cannot begin inside the rail');
});
