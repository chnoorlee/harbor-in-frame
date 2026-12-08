import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, BoxGeometry, Matrix4, PerspectiveCamera, Quaternion, Vector3, NearestFilter } from 'three';
import { createToonMaterial, createInkEdges } from '../src/toon-style.js';
import { makeCast, castColors } from '../src/planet-characters.js';
import { createFollowSolver } from '../src/follow-camera-solver.js';
import { createConversationCamera } from '../src/conversation-camera.js';
import { followVerticalOffset } from '../src/planet-camera.js';
import { normalAt } from '../src/planet-map.js';
import { CHARACTER_SCALE, CHARACTER_UNIT, CAMERA_NEAR } from '../src/character-metrics.js';

test('toon materials reuse one unfiltered ramp without sharing mutable clothing colours', () => {
  const coat = createToonMaterial({ color: '#f0bd58' });
  const roof = createToonMaterial({ color: '#326b57' });
  assert.ok(coat.isMeshToonMaterial && roof.isMeshToonMaterial);
  assert.equal(coat.gradientMap, roof.gradientMap, 'every prop should reuse the small lighting ramp');
  assert.equal(coat.gradientMap.magFilter, NearestFilter, 'painted light bands should not blur');
  assert.equal(coat.gradientMap.minFilter, NearestFilter);
  assert.equal(coat.gradientMap.generateMipmaps, false);
  const values = [...coat.gradientMap.image.data];
  assert.ok(values.length > 1 && values.length <= 8);
  assert.ok(values.every((value, index) => Number.isFinite(value) && (index === 0 || value > values[index - 1])));
  const roofColour = roof.color.getHex();
  coat.color.set('#aa5544');
  assert.equal(roof.color.getHex(), roofColour, 'one actor changing colour must not recolour a neighbour');
  coat.dispose();
  roof.dispose();
});

test('ink edges follow rotated spherical prop transforms without changing source geometry', () => {
  const source = new BoxGeometry(1, 1, 1);
  const before = Array.from(source.attributes.position.array);
  const matrix = new Matrix4().compose(
    new Vector3(12, -7, 18),
    new Quaternion().setFromAxisAngle(new Vector3(1, 2, 3).normalize(), 0.82),
    new Vector3(1.7, 3.2, 0.9),
  );
  const outline = createInkEdges(source, [matrix]);
  const {instanceStart,instanceEnd} = outline.geometry.attributes;
  assert.ok(outline.isLineSegments2 && instanceStart.count > 0 && instanceStart.count === instanceEnd.count);
  for(const endpoints of [instanceStart,instanceEnd]) {
    for(let index=0;index<endpoints.count;index++) {
      assert.ok([endpoints.getX(index),endpoints.getY(index),endpoints.getZ(index)].every(Number.isFinite));
    }
  }
  source.computeBoundingBox();
  outline.geometry.computeBoundingBox();
  const expected = source.boundingBox.clone().applyMatrix4(matrix);
  assert.ok(outline.geometry.boundingBox.min.distanceTo(expected.min) < 1e-5);
  assert.ok(outline.geometry.boundingBox.max.distanceTo(expected.max) < 1e-5);
  assert.deepEqual(Array.from(source.attributes.position.array), before);
  assert.ok(Number.isFinite(outline.geometry.boundingSphere.radius));
  source.dispose();
  outline.geometry.dispose();
  outline.material.dispose();
});

test('all neighbours and the postie keep valid poses and return exactly to rest', () => {
  const makeCharacter = makeCast();
  const specs = [
    ...castColors,
    { coat: 0xf0bd58, hat: 0xc94c43, pants: 0x286b66, skin: 0xdda57b, accessory: 'mail', scale: 0.98 },
  ];
  for (const spec of specs) {
    const actor = makeCharacter(spec);
    const snapshot = () => {
      actor.root.updateMatrixWorld(true);
      const transforms = [];
      actor.root.traverse((part) => transforms.push(...part.matrixWorld.elements));
      return transforms;
    };
    actor.pose(0, 0);
    const resting = snapshot();
    for (const [step, idle] of [[-1, -.25], [1, .25], [.59, 0], [0, .045]]) {
      actor.pose(step, idle);
      assert.ok(snapshot().every(Number.isFinite), actor.root.name + ': invalid animated transform');
      const bounds = new Box3().setFromObject(actor.root);
      assert.ok(!bounds.isEmpty() && bounds.max.y < 3 && bounds.min.y > -.5, actor.root.name + ': pose left its walking footprint');
    }
    actor.pose(0, 0);
    assert.deepEqual(snapshot(), resting, actor.root.name + ': neutral/reduced-motion pose must not accumulate drift');
  }
});

test('tailored outfit changes survive partial selections and leave other actors unchanged', () => {
  const makeCharacter=makeCast();
  const specs={coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail'};
  const actor=makeCharacter(specs);
  const neighbour=makeCharacter(castColors[1]);
  const secondPostie=makeCharacter(specs);
  const appearance=root=>{
    root.updateMatrixWorld(true);
    const parts=[];
    root.traverseVisible(part=>{
      if(part.isMesh&&part.material.color) parts.push([part.uuid,part.material.color.getHex(),...part.matrixWorld.elements]);
    });
    return parts;
  };
  const resting=appearance(actor.root), neighbourBefore=appearance(neighbour.root), secondBefore=appearance(secondPostie.root);
  const restingMeshes=new Set(resting.map(([id])=>id));
  assert.deepEqual(actor.setOutfit({hair:2,top:1,bottom:2,shoes:3}),{hair:2,top:1,bottom:2,shoes:3});
  const tailored=appearance(actor.root);
  assert.ok(tailored.some(([id])=>!restingMeshes.has(id)),'changing the top should change its visible tailoring as well as its colour');
  assert.deepEqual(actor.setOutfit({top:2}),{hair:2,top:2,bottom:2,shoes:3},'changing a shirt must preserve hair, trousers and shoes');
  assert.deepEqual(appearance(neighbour.root),neighbourBefore,'the neighbour shares geometry, never mutable clothing colours');
  assert.deepEqual(appearance(secondPostie.root),secondBefore,'one postie changing outfit must not dress a second postie');
  actor.pose(.59,.045,.4);
  actor.setOutfit({hair:0,top:0,bottom:0,shoes:0});
  actor.pose(0,0);
  assert.deepEqual(appearance(actor.root),resting,'returning to the initial outfit and pose should restore its complete visible appearance');
});

test('walking soles stay above the local street and one foot supports every pose', () => {
  const actor = makeCast()({coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail'});
  const soles=[];
  actor.root.traverse(part => { if(part.name==='shoe-sole') soles.push(part); });
  assert.equal(soles.length,2);
  const vertex=new Vector3();
  for(const phase of [-1,-.75,-.59,-.25,0,.25,.59,.75,1]) {
    actor.pose(phase,0);
    actor.root.updateMatrixWorld(true);
    let minimum=Infinity;
    for(const sole of soles) {
      const positions=sole.geometry.attributes.position;
      for(let i=0;i<positions.count;i++) {
        vertex.fromBufferAttribute(positions,i).applyMatrix4(sole.matrixWorld);
        minimum=Math.min(minimum,vertex.y);
        assert.ok(vertex.y>=.01199,`phase ${phase}: a sole penetrated the street`);
      }
    }
    assert.ok(Math.abs(minimum-.012)<1e-6,`phase ${phase}: both feet float above the street`);
  }
});

test('the rebuilt cast keeps shoe contact after runtime scaling and spherical placement', () => {
  const makeCharacter = makeCast();
  const specs = [
    ...castColors.map(spec => ({...spec, scale: .89 * CHARACTER_UNIT})),
    {coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail',scale:CHARACTER_SCALE},
  ];
  const point = new Vector3();
  for (const spec of specs) {
    const actor = makeCharacter(spec);
    const soles = [];
    actor.root.traverse(part => { if (part.name === 'shoe-sole') soles.push(part); });
    assert.equal(soles.length, 2);
    for (const [lon, lat] of [[0, 0], [37, 84], [-124, -79]]) {
      const normal = normalAt(lon, lat);
      actor.root.position.copy(normal).multiplyScalar(19);
      actor.root.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), normal);
      for (const [step, idle, gesture] of [[-.59, 0, 0], [0, 0, 0], [.59, .045, .5]]) {
        actor.pose(step, idle, gesture);
        actor.root.updateMatrixWorld(true);
        let support = Infinity;
        for (const sole of soles) {
          const vertices = sole.geometry.attributes.position;
          for (let i = 0; i < vertices.count; i++) {
            point.fromBufferAttribute(vertices, i).applyMatrix4(sole.matrixWorld).sub(actor.root.position);
            const height = point.dot(normal);
            assert.ok(height >= -1e-7, `${actor.root.name}: a shoe goes beneath the spherical street`);
            support = Math.min(support, height);
          }
        }
        assert.ok(support < .02 * spec.scale, `${actor.root.name}: both shoes float after runtime scaling`);
      }
    }
  }
});

test('the actual dressed courier fits the follow and wardrobe cameras in landscape and portrait', () => {
  const actor = makeCast()({coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail',scale:CHARACTER_SCALE});
  const openSpace = {constrainDistance: (_focus, _ray, distance) => distance};
  const follow = createFollowSolver(openSpace), portrait = createConversationCamera(openSpace);
  const matrix = new Matrix4(), point = new Vector3(), side = new Vector3();
  const poses = [
    [-.59, 0, 0], [0, 0, 0], [.59, 0, 0], [0, .045, .5],
    ...[0, .6 * Math.PI, 1.2 * Math.PI, 1.6 * Math.PI].map(phase => [Math.sin(phase) * .59, 0, 0, {phase, strength:1}]),
  ];
  for (const [lon, lat] of [[0, 0], [-29, 73]]) {
    const normal = normalAt(lon, lat);
    const heading = new Vector3(0, 1, 0).addScaledVector(normal, -normal.y).normalize();
    side.crossVectors(normal, heading).normalize();
    actor.root.position.copy(normal).multiplyScalar(19);
    actor.root.quaternion.setFromRotationMatrix(matrix.makeBasis(side, normal, heading));
    for (let outfit = 0; outfit < 4; outfit++) {
      actor.setOutfit({hair:outfit % 3, top:outfit, bottom:outfit, shoes:outfit});
      for (const [step, idle, gesture, gait] of poses) {
        actor.pose(step, idle, gesture, gait);
        actor.root.updateMatrixWorld(true);
        for (const aspect of [16 / 9, 390 / 844]) for (const kind of ['follow', 'wardrobe']) for (const zoom of kind === 'follow' ? [1, 1.16, 1.32] : [1]) {
          const pose = kind === 'follow'
            ? follow.solve({position:actor.root.position, normal, forward:heading, aspect, zoom})
            : portrait.sample({hero:actor.root.position, normal, heading, aspect});
          const camera = new PerspectiveCamera(pose.fov, aspect, CAMERA_NEAR, 320);
          camera.position.copy(pose.eye);
          camera.quaternion.copy(pose.rotation);
          camera.setViewOffset(aspect * 1000, 1000,
            kind === 'follow' && aspect > 1 ? aspect * 110 : 0,
            kind === 'wardrobe' ? 100 : 1000 * followVerticalOffset({wide:aspect > 1 ? 1 : 0, zoom}), aspect * 1000, 1000);
          camera.updateMatrixWorld();
          let count = 0;
          actor.root.traverseVisible(mesh => {
            // Inspect drawn clothing/skin, omitting the ground shadow and the
            // shader-expanded duplicate outline. No authored body ratios are
            // required; the model must simply fit the real runtime camera.
            if (!mesh.isMesh || !mesh.material.isMeshToonMaterial) return;
            const vertices = mesh.geometry.attributes.position;
            for (let i = 0; i < vertices.count; i++) {
              // Mesh.getVertexPosition includes skin weights and morph targets;
              // raw bind vertices no longer describe the visible garment pose.
              mesh.getVertexPosition(i, point).applyMatrix4(mesh.matrixWorld).project(camera);
              assert.ok(Number.isFinite(point.x + point.y + point.z), `${kind}: invalid model projection`);
              assert.ok(Math.abs(point.x) < .99 && Math.abs(point.y) < .99 && point.z > -1 && point.z < 1,
                `${kind} / ${aspect} / outfit ${outfit} / step ${step}: visible ${mesh.name || 'body'} geometry is cropped`);
              count++;
            }
          });
          assert.ok(count > 0, 'the model must have visible body geometry');
        }
      }
    }
  }
});
