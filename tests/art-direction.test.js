import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, BoxGeometry, Matrix4, Quaternion, Vector3, NearestFilter } from 'three';
import { createToonMaterial, createInkEdges } from '../src/toon-style.js';
import { makeCast, castColors } from '../src/planet-characters.js';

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
