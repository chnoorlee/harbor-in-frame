import { BODY_HEIGHT, CAMERA_NEAR, FERRY_CAMERA_ELEVATION } from '../src/character-metrics.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { Matrix4, Mesh, PerspectiveCamera, Quaternion, Raycaster, Scene, Vector3 } from 'three';
import { createFollowPose, MIN_ELEVATION, MAX_ELEVATION, visibleAboveGlobe, followVerticalOffset } from '../src/planet-camera.js';
import { normalAt, RADIUS, stops } from '../src/planet-map.js';
import { createPlanetWorld, surfaceRadius } from '../src/planet-world.js';
import { createFerryVoyage } from '../src/planet-ferry.js';
import { FERRY_DOCKS } from '../src/harbour-sites.js';

test('wide follow leaves street ahead while retaining headroom and feet near the lower frame', () => {
  const position = new Vector3(0, 18, 0), normal = new Vector3(0, 1, 0), forward = new Vector3(0, 0, 1);
  const pose = createFollowPose().sample({position, normal, forward, aspect:16 / 9});
  const camera = new PerspectiveCamera(pose.fov, 16 / 9, CAMERA_NEAR, 320);
  camera.position.copy(pose.eye);
  camera.quaternion.copy(pose.rotation);
  camera.setViewOffset(1600, 900, 176, 900 * followVerticalOffset(), 1600, 900);
  camera.updateMatrixWorld();
  const feet = position.clone().project(camera), head = position.clone().addScaledVector(normal, BODY_HEIGHT).project(camera);
  const feetY = (1 - feet.y) / 2, headY = (1 - head.y) / 2;
  assert.ok(feetY > .86 && feetY < .94, 'default wide view leaves a little ground below the shoes');
  assert.ok(headY > .38 && headY < .5, 'the courier should not occupy the upper half of the street view');
  assert.ok((feet.x + 1) / 2 > .36 && (feet.x + 1) / 2 < .42);
  assert.equal(followVerticalOffset({wide:0}), 0, 'portrait composition stays unchanged');
  assert.equal(followVerticalOffset({zoom:1.32}), 0, 'zooming in reserves the lower edge for the shoes');
  assert.equal(followVerticalOffset({ferry:1}), 0, 'the boat keeps its existing passenger framing');
});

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
          const camera = new PerspectiveCamera(pose.fov, aspect, CAMERA_NEAR, 320);
          camera.position.copy(pose.eye);
          camera.quaternion.copy(pose.rotation);
          camera.updateMatrixWorld();
          for (const height of [0, BODY_HEIGHT]) {
            const projected = position.clone().addScaledVector(normal, height).project(camera);
            assert.ok(Math.abs(projected.x) < 0.75 && Math.abs(projected.y) < 0.85, `courier clipped at ${lon},${lat}, ${aspect}, ${zoom}, ${elevation}`);
            assert.ok(projected.z > -1 && projected.z < 1);
          }
          assert.ok(pose.eye.length() > surfaceRadius(pose.eye.clone().normalize()) + 0.12);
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
        const pose = rig.sample({ position, normal, forward: heading, aspect, ferry: 1, elevation: FERRY_CAMERA_ELEVATION });
        const camera = new PerspectiveCamera(pose.fov, aspect, CAMERA_NEAR, 320);
        camera.position.copy(pose.eye);
        camera.quaternion.copy(pose.rotation);
        camera.updateMatrixWorld();
        for (const height of [0, BODY_HEIGHT]) {
          const projected = position.clone().addScaledVector(normal, height).project(camera);
          assert.ok(Math.abs(projected.x) < 0.75 && Math.abs(projected.y) < 0.85,
            `${from.id}: passenger clipped at crossing progress ${progress}`);
          assert.ok(projected.z > -1 && projected.z < 1);
        }
        assert.ok(pose.eye.length() > surfaceRadius(pose.eye.clone().normalize()) + 0.4,
          `${from.id}: camera entered the harbour terrain`);
      }
      assert.ok(samples < 700, 'ferry must finish within its expected duration');
    } while (progress < 1);
    assert.ok(voyage.rider.normal.distanceTo(normalAt(to.lon, to.lat)) < 1e-8);
    assert.ok(Math.abs(voyage.rider.lift) < 1e-8, 'camera follows the passenger back down to the landing');
  }
});

test('the scaled ferry camera sees the passenger feet and head over the actual cabin roof', () => {
  const scene=new Scene(), previousDocument=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  let world;
  try { world=createPlanetWorld(scene); }
  finally {
    if(previousDocument===undefined) delete globalThis.document;
    else globalThis.document=previousDocument;
  }
  const matrix=new Matrix4(), size=new Vector3(), center=new Vector3();
  let ferryGroup, roofSource, roofTransform;
  scene.traverse(mesh=>{
    if(!mesh.isInstancedMesh) return;
    let group=mesh.parent;
    while(group?.parent && group.parent!==scene) group=group.parent;
    if(!group || group.visible || group.userData.cameraObstacle!==false) return;
    for(let index=0;index<mesh.count;index++) {
      mesh.getMatrixAt(index,matrix);
      size.setFromMatrixScale(matrix); center.setFromMatrixPosition(matrix);
      if(Math.abs(size.x-.96)<1e-5 && Math.abs(size.y-.094)<1e-5 && Math.abs(center.y-1.684)<1e-5) {
        ferryGroup=group; roofSource=mesh; roofTransform=matrix.clone();
      }
    }
  });
  assert.ok(roofSource,'find the actual initially hidden passenger ferry roof');
  const roof=new Mesh(roofSource.geometry,roofSource.material);
  roof.matrixAutoUpdate=false;
  const ray=new Raycaster(), rig=createFollowPose();
  let checked=0;
  for(const from of FERRY_DOCKS) {
    const to=FERRY_DOCKS.find(dock=>dock!==from);
    const voyage=createFerryVoyage(from,to,normalAt(from.lon,from.lat),world.groundRadius);
    for(let elapsed=0;elapsed<24;elapsed+=.25) {
      const progress=voyage.advance(.25,true);
      if(progress>=1) break;
      if(voyage.rider.speed!==0) continue;
      world.animate(elapsed,{motion:false,ferryRide:voyage.boat});
      scene.updateMatrixWorld(true);
      roof.matrix.multiplyMatrices(ferryGroup.matrixWorld,roofTransform);
      roof.updateMatrixWorld(true);
      const {normal,heading,lift}=voyage.rider;
      const position=normal.clone().multiplyScalar(world.groundRadius(normal)+lift);
      for(const aspect of [16/9,390/844]) for(const zoom of [.72,1,1.32]) {
        const pose=rig.sample({position,normal,forward:heading,aspect,zoom,ferry:1,elevation:FERRY_CAMERA_ELEVATION});
        for(const height of [0,BODY_HEIGHT*.45,BODY_HEIGHT]) {
          const target=position.clone().addScaledVector(normal,height);
          const direction=target.clone().sub(pose.eye);
          ray.set(pose.eye,direction.clone().normalize());
          ray.far=direction.length()-.001;
          assert.equal(ray.intersectObject(roof,false).length,0,
            `${from.id}: cabin roof hides height ${height}, aspect ${aspect}, zoom ${zoom}`);
          checked++;
        }
      }
    }
  }
  assert.ok(checked>100,'cover both sailing directions and all camera sizes throughout the crossing');
});
