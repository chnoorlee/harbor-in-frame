import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Vector3, Quaternion } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { makeCast, castColors } from '../src/planet-characters.js';

const postieSpec={coat:0xf0bd58,hat:0xc94c43,pants:0x286b66,skin:0xdda57b,accessory:'mail',scale:.34};
const make=makeCast();

test('the live cast uses normalized weighted geometry and independent complete skeletons',()=>{
  const first=make(postieSpec), second=make(postieSpec), zhou=make({...castColors[0],scale:.31});
  const meshes=[]; first.root.traverse(node=>{if(node.isSkinnedMesh)meshes.push(node);});
  assert.ok(meshes.length>=8);
  assert.notEqual(first.rig.skeleton,second.rig.skeleton);
  assert.equal(first.rig.skeleton.bones.length,19);
  for(const mesh of meshes) {
    const {skinIndex,skinWeight,uv}=mesh.geometry.attributes;
    assert.ok(uv&&uv.count===skinWeight.count);
    let blended=0;
    for(let i=0;i<skinWeight.count;i++) {
      const weights=[skinWeight.getX(i),skinWeight.getY(i),skinWeight.getZ(i),skinWeight.getW(i)];
      assert.ok(Math.abs(weights.reduce((a,b)=>a+b,0)-1)<1e-6);
      assert.ok(weights.every(w=>w>=0&&w<=1));
      assert.ok(skinIndex.getX(i)<19&&skinIndex.getY(i)<19);
      if(weights.filter(w=>w>0).length>1)blended++;
    }
    if(mesh.name.includes('arm')||mesh.name.includes('trouser-0'))assert.ok(blended>0,'joints must interpolate weights rather than rigidly reparent split geometry');
  }
  const jacket=first.root.getObjectByName('jacket'), twin=second.root.getObjectByName('jacket');
  assert.equal(jacket.geometry,twin.geometry,'immutable sculpt data is shared');
  assert.notEqual(jacket.material,twin.material,'outfit changes remain per actor');
  assert.notEqual(first.dimensions.authored.halfWidth,zhou.dimensions.authored.halfWidth);
  assert.ok(first.root.getObjectByName('head').position.y!==zhou.root.getObjectByName('head').position.y);
  assert.ok(first.dimensions.authored.height/.344>5.5&&first.dimensions.authored.height/.344<6.5);
});

test('skin deformation follows bends and spherical root placement without double transforms',()=>{
  const actor=make(postieSpec), arm=actor.root.getObjectByName('continuous-arm-1');
  actor.pose(0,0);
  const points=[0,100,150].map(i=>arm.getVertexPosition(i,new Vector3()).applyMatrix4(arm.matrixWorld));
  const rotation=new Quaternion().setFromAxisAngle(new Vector3(1,2,3).normalize(),.8), translation=new Vector3(10,-7,14);
  actor.root.position.copy(translation); actor.root.quaternion.copy(rotation); actor.root.updateMatrixWorld(true);actor.rig.skeleton.update();
  for(const [j,i] of [0,100,150].entries()) {
    const expected=points[j].clone().applyQuaternion(rotation).add(translation);
    const actual=arm.getVertexPosition(i,new Vector3()).applyMatrix4(arm.matrixWorld);
    assert.ok(actual.distanceTo(expected)<1e-6,'bone and actor transforms must be applied exactly once');
  }
  const before=arm.getVertexPosition(150,new Vector3());
  actor.setPerformance({kind:'read',weight:1,time:.5}); actor.pose(0,0);
  const after=arm.getVertexPosition(150,new Vector3());
  assert.ok(before.distanceTo(after)>.08,'continuous arm geometry must actually deform into the reading pose');
  for(const mesh of [arm,actor.root.getObjectByName('jacket')]) {
    for(let i=0;i<mesh.geometry.attributes.position.count;i++) {
      const vertex=mesh.getVertexPosition(i,new Vector3());
      assert.ok(Number.isFinite(vertex.x+vertex.y+vertex.z));
    }
  }
});

test('faces preserve curved volume, independent expressions, and real grip anchors',()=>{
  const actor=make(postieSpec), zhou=make(castColors[0]);
  const normals=actor.root.getObjectByName('face').geometry.attributes.normal;
  const front=[]; for(let i=0;i<normals.count;i++) if(normals.getZ(i)>.65)front.push(normals.getX(i));
  assert.ok(Math.max(...front)-Math.min(...front)>.4,'front cheeks cannot use one shared flat normal');
  actor.setExpression({blink:1,smile:1,lookYaw:.6});actor.pose(0,0);
  assert.ok(actor.root.getObjectByName('left-eye').scale.y<.1);
  assert.equal(actor.root.getObjectByName('mouth').morphTargetInfluences[0],1);
  assert.equal(zhou.root.getObjectByName('mouth').morphTargetInfluences[0],0);
  assert.ok(zhou.root.getObjectByName('zhou-moustache'));
  assert.ok(actor.handAnchors.right.parent===actor.rig.rightHand);
  assert.ok(actor.handAnchors.bag.parent===actor.rig.chest);
  actor.setExpression({blink:0,smile:0,lookYaw:0}); actor.pose(0,0);
  assert.equal(actor.root.getObjectByName('left-eye').scale.y,1);
});

test('hand targets solve the actual rotated palm grip and face-to-face exchange stays in reach',()=>{
  const actor=make(postieSpec), target=new Vector3(), actual=new Vector3();
  const rotation=new Quaternion().setFromAxisAngle(new Vector3(1,2,3).normalize(),.83);
  actor.root.position.set(5,9,-7); actor.root.quaternion.copy(rotation);
  const unchangedPosition=actor.root.position.clone(), unchangedRotation=actor.root.quaternion.clone();
  for(const [hand,side] of [['left',-1],['right',1]]) for(const depth of [.20,.30,.45]) {
    actor.root.updateMatrixWorld(true);
    target.set(side*.18,1.26,depth);actor.root.localToWorld(target);
    actor.setPerformance({kind:'operate',weight:1,handTargets:{[hand]:target}});actor.pose(0,0);
    actor.handAnchors[hand].getWorldPosition(actual);
    assert.ok(actual.distanceTo(target)<1e-6,'reachable endpoint must be the grip, including wrist rotation and palm depth');
    assert.ok(actor.root.position.equals(unchangedPosition));assert.ok(actor.root.quaternion.equals(unchangedRotation));
  }
  const hero=make(postieSpec), zhou=make({...castColors[0],scale:.31}), offset=new Vector3(7,-4,12);
  hero.root.position.copy(offset);hero.root.quaternion.copy(rotation);
  zhou.root.position.set(0,0,.35).applyQuaternion(rotation).add(offset);
  zhou.root.quaternion.copy(rotation).multiply(new Quaternion().setFromAxisAngle(new Vector3(0,1,0),Math.PI));
  target.set(0,.425,.175).applyQuaternion(rotation).add(offset);
  for(const actor of [hero,zhou]) {actor.setPerformance({kind:'offer',weight:1,handTargets:{right:target}});actor.pose(0,0);}
  const separation=hero.handAnchors.right.getWorldPosition(new Vector3()).distanceTo(zhou.handAnchors.right.getWorldPosition(new Vector3()));
  assert.ok(separation<.006,'different arm lengths must meet without translating either actor');
});

test('exported editable character deliveries contain real skins and named in-place clips',async()=>{
  for(const name of ['postie-painterly','zhou-painterly']) {
    const bytes=readFileSync(new URL('../public/models/'+name+'.glb',import.meta.url));
    assert.equal(bytes.readUInt32LE(0),0x46546c67);
    const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
    const skins=[];gltf.scene.traverse(node=>{if(node.isSkinnedMesh)skins.push(node);});
    assert.equal(skins.length,8,'the GLB includes only the default visible sleeve pair');
    assert.ok(skins.every(mesh=>mesh.skeleton.bones.length===19));
    const defaultSleeve=name==='postie-painterly'?'rolled-sleeve-':'long-sleeve-';
    const hiddenSleeve=name==='postie-painterly'?'long-sleeve-':'rolled-sleeve-';
    for(const side of [0,1]) {
      assert.ok(gltf.scene.getObjectByName(defaultSleeve+side));
      assert.equal(gltf.scene.getObjectByName(hiddenSleeve+side),undefined,'hidden outfit layers must not overlap in an external viewer');
    }
    const names=gltf.animations.map(clip=>clip.name);
    for(const clip of ['idle','start','walk','run','stop','turn','offer','receive','read','operate']) assert.ok(names.includes(clip));
    assert.ok(gltf.animations.every(clip=>clip.tracks.length>30&&clip.duration>0));
    assert.ok(gltf.animations.every(clip=>clip.tracks.every(track=>!track.name.startsWith(name+'.position'))),'controller alone owns world travel');
  }
});
