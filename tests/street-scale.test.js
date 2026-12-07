import test from 'node:test';
import assert from 'node:assert/strict';
import { Color, Matrix4, Mesh, Raycaster, Scene, Vector3 } from 'three';
import { createPlanetWorld } from '../src/planet-world.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { normalAt, RADIUS, stops } from '../src/planet-map.js';
import { BODY_HEIGHT, COLLISION_HEIGHT, COLLISION_RADIUS } from '../src/character-metrics.js';

const scene = new Scene();
globalThis.document = { createElement: () => ({ getContext: () => ({fillRect() {}, strokeRect() {}, fillText() {}}) }) };
const world = createPlanetWorld(scene);
delete globalThis.document;

function instanceWhere(predicate) {
  const transform = new Matrix4(), size = new Vector3(), color = new Color();
  for (const mesh of scene.children) {
    if (!mesh.isInstancedMesh) continue;
    for (let index = 0; index < mesh.count; index++) {
      mesh.getMatrixAt(index, transform);
      mesh.getColorAt(index, color);
      size.setFromMatrixScale(transform);
      if (predicate(mesh, size, color)) return {mesh, transform: transform.clone(), size: size.clone()};
    }
  }
  assert.fail('expected the existing Blue House geometry');
}

const house = instanceWhere((mesh, size, color) => mesh.geometry.type === 'RoundedBoxGeometry'
  && color.getHexString() === '477f9d' && Math.abs(size.x - 2.62) < 1e-5);
const blue = stops.find(stop => stop.id === 'blue');
const hub = normalAt(blue.lon, blue.lat);
const east = new Vector3().crossVectors(new Vector3(0, 1, 0), hub).normalize();
const south = new Vector3().crossVectors(east, hub).normalize();
// This is the original street location, independent of the new building height.
const normal = hub.clone().multiplyScalar(RADIUS).addScaledVector(east, -2.3).addScaledVector(south, -2.48).normalize();
const anchor = normal.clone().multiplyScalar(world.surfaceRadius(normal));
const right = new Vector3().setFromMatrixColumn(house.transform, 0).normalize();

test('street doors and storeys fit the courier without moving the existing building footprint', () => {
  const center = new Vector3().setFromMatrixPosition(house.transform);
  const horizontal = center.clone().sub(anchor);
  horizontal.addScaledVector(normal, -horizontal.dot(normal));
  assert.ok(horizontal.length() < 1e-5, 'the original Blue House anchor must stay on the same street');
  assert.ok(Math.abs(house.size.x - 2.62) < 1e-5 && Math.abs(house.size.z - 1.74) < 1e-5,
    'the existing street clearances depend on the unchanged footprint');
  assert.ok(house.size.y > BODY_HEIGHT * 4, 'a three-storey frontage must tower over a person');

  const door = instanceWhere((_mesh, size, color) => color.getHexString() === '315f58'
    && Math.abs(size.x - 2.62 * .21) < 1e-5);
  assert.ok(Math.abs(door.size.y - .75) < 1e-5, 'the doorway should retain human clearance');
  assert.ok(door.size.y >= BODY_HEIGHT && door.size.y < BODY_HEIGHT * 1.2);
  const doorTop = new Vector3().setFromMatrixPosition(door.transform).sub(anchor).dot(normal) + door.size.y / 2;
  const sign = scene.children.find(mesh => mesh.geometry?.type === 'PlaneGeometry'
    && Math.abs(mesh.geometry.parameters.width - 1.68) < 1e-5);
  assert.ok(sign, 'the Blue House keeps its existing shop sign');
  const signBottom = sign.position.clone().sub(anchor).dot(normal) - sign.geometry.parameters.height / 2;
  assert.ok(signBottom > doorTop, 'the raised sign must clear the taller doorway');
});

test('collision and camera probes use the raised rendered wall, including above its previous roofline', () => {
  // Use the real generated wall transform so neighbouring roof props cannot
  // accidentally make this check pass when the wall collider is too short.
  const isolated = new Scene();
  const wall = new Mesh(house.mesh.geometry, house.mesh.material);
  wall.matrixAutoUpdate = false;
  wall.matrix.copy(house.transform);
  isolated.add(wall);
  const obstacles = createCameraObstacles(isolated, {radius: .065, minDistance: .1});
  const feet = anchor.clone().addScaledVector(normal, 2.45);
  assert.equal(obstacles.canOccupy(feet, normal, {height: COLLISION_HEIGHT, radius: COLLISION_RADIUS}), false,
    'the courier cannot occupy the newly raised upper wall');
  const focus = anchor.clone().addScaledVector(normal, 2.6).addScaledVector(right, 4);
  const distance = obstacles.constrainDistance(focus, right.clone().negate(), 8);
  assert.ok(distance > 2.4 && distance < 2.7, 'the camera must stop at the actual upper facade');
});

test('ground contact follows rendered paving while bare land and ferry water retain their terrain height', () => {
  const spawn = normalAt(-8.6, -17.6);
  const lift = world.groundRadius(spawn) - world.surfaceRadius(spawn);
  assert.ok(lift > .065 && lift < .067, 'the opening street must not bury the courier shoes');
  for (const stop of stops) {
    const radial = normalAt(stop.lon, stop.lat);
    assert.ok(Math.abs(world.groundRadius(radial) - world.surfaceRadius(radial) - .098) < 1e-5,
      stop.id + ': stand on the top of the existing circular paving');
  }
  for (const radial of [normalAt(150, 55), normalAt(35, 7)]) {
    assert.equal(world.groundRadius(radial), world.surfaceRadius(radial), 'bare land and water gain no constant lift');
  }
  assert.ok(world.groundRadius(normal) - world.surfaceRadius(normal) < .12,
    'the nearby house roof is never used as a standing surface');
});

test('the ground broadphase agrees with full rendered-road intersections across the island', () => {
  const surfaces = scene.children.filter(mesh => mesh.userData.walkableSurface);
  for (const mesh of scene.children) {
    for (const index of mesh.userData.walkableInstances ?? []) {
      const support = new Mesh(mesh.geometry, mesh.material);
      support.matrixAutoUpdate = false;
      mesh.getMatrixAt(index, support.matrix);
      support.updateMatrixWorld(true);
      surfaces.push(support);
    }
  }
  const ray = new Raycaster(), radial = new Vector3(), corner = new Vector3();
  let checked = 0;
  for (const mesh of surfaces) {
    if (!mesh.userData.walkableSurface) continue;
    const positions = mesh.geometry.attributes.position, indices = mesh.geometry.index;
    for (let index = 0; index < indices.count; index += 3 * 31) {
      radial.set(0, 0, 0);
      for (let vertex = 0; vertex < 3; vertex++) {
        radial.add(corner.fromBufferAttribute(positions, indices.getX(index + vertex)));
      }
      radial.normalize();
      const terrain = world.surfaceRadius(radial);
      ray.set(radial.clone().multiplyScalar(terrain + .3), radial.clone().negate());
      ray.far = .6;
      const hits = ray.intersectObjects(surfaces, false);
      const expected = Math.max(terrain, ...hits.map(hit => hit.point.dot(radial)));
      assert.ok(Math.abs(world.groundRadius(radial) - expected) < 1e-5, 'local ground hash missed a rendered path');
      checked++;
    }
  }
  assert.ok(checked > 150, 'cover main streets, narrow paths, hills and both waterfronts');
});

test('shop entrance steps support the feet outside the solid wall footprint', () => {
  const porch = instanceWhere((_mesh, size, color) => color.getHexString() === 'add0c2'
    && Math.abs(size.x - 2.76) < 1e-5 && Math.abs(size.z - .37) < 1e-5);
  // The front half of the existing step is in front of the wall, so it is a
  // genuine walking surface even though its thin geometry is no collider.
  const porchTop = new Vector3(0, .5, .2).applyMatrix4(porch.transform);
  const radial = porchTop.clone().normalize();
  assert.ok(Math.abs(world.groundRadius(radial) - porchTop.length()) < 1e-5,
    'the shoes must land on the rendered step rather than the terrain below it');
  assert.ok(world.groundRadius(radial) - world.surfaceRadius(radial) > .12);
  const obstacles = createCameraObstacles(scene);
  const feet = radial.clone().multiplyScalar(world.groundRadius(radial));
  assert.equal(obstacles.canOccupy(feet, radial, {height: COLLISION_HEIGHT, radius: COLLISION_RADIUS}), true,
    'registering the step must not turn the walkable frontage into a solid wall');

  const foundation = instanceWhere((_mesh, size, color) => color.getHexString() === '376f8a'
    && Math.abs(size.x - 2.72) < 1e-5 && Math.abs(size.z - 1.85) < 1e-5);
  const exposedTop = new Vector3(.495, .5, 0).applyMatrix4(foundation.transform);
  assert.ok(Math.abs(world.groundRadius(exposedTop.clone().normalize()) - exposedTop.length()) < 1e-5,
    'the low exposed foundation also keeps its existing rendered contact height');
});
