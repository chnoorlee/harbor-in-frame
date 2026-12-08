import test from 'node:test';
import assert from 'node:assert/strict';
import { Matrix3, Mesh, Raycaster, Scene, Vector3 } from 'three';
import { createPlanetWorld } from '../src/planet-world.js';
import { normalAt } from '../src/planet-map.js';

const scene=new Scene();
const previousDocument=globalThis.document;
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
let world;
try { world=createPlanetWorld(scene); }
finally { if(previousDocument===undefined) delete globalThis.document; else globalThis.document=previousDocument; }

test('per-foot contact agrees with rendered terrain and paving triangles including surface normal', () => {
  const supports=scene.children.filter(mesh=>mesh.userData.walkableSurface||mesh.userData.terrainSurface);
  for(const mesh of scene.children) for(const index of mesh.userData.walkableInstances??[]) {
    const instance=new Mesh(mesh.geometry,mesh.material);
    instance.matrixAutoUpdate=false;
    mesh.getMatrixAt(index,instance.matrix);
    instance.updateMatrixWorld(true);
    supports.push(instance);
  }
  const ray=new Raycaster(), expectedNormal=new Vector3(), normalMatrix=new Matrix3();
  const out={point:new Vector3(),normal:new Vector3()};
  for(const [lon,lat] of [[-8.6,-17.6],[2.609,-18.944],[21.99,-23.945],[-35,-40],[150,55],[179,25],[-179,25],[0,88],[49,-25.5]]) {
    const normal=normalAt(lon,lat);
    const worldPoint=normal.clone().multiplyScalar(28);
    const before=worldPoint.clone();
    ray.set(worldPoint,normal.clone().negate()); ray.far=20;
    const hit=ray.intersectObjects(supports,false)[0];
    assert.ok(hit, 'a rendered support exists');
    const contact=world.sampleGround(worldPoint,out);
    assert.equal(contact,out,'a caller can reuse its per-foot vectors');
    assert.ok(contact.point.distanceTo(hit.point)<1e-5, `${lon},${lat}: contact must use the rendered surface`);
    expectedNormal.copy(hit.face.normal).applyMatrix3(normalMatrix.getNormalMatrix(hit.object.matrixWorld)).normalize();
    if(expectedNormal.dot(normal)<0) expectedNormal.negate();
    assert.ok(contact.normal.dot(expectedNormal)>.99999,'use the actual face slope, not an assumed world up');
    assert.equal(contact.surfaceId,'harbour-ground');
    assert.deepEqual(worldPoint,before);
  }
  assert.equal(world.sampleGround(new Vector3()),null);
  assert.equal(world.sampleGround(new Vector3(NaN,0,0)),null);
  assert.equal(world.sampleGround(normalAt(35,7)),null,'water is not a foot support');
});
