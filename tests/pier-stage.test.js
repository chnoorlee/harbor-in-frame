import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3,Quaternion} from 'three';
import {makeCast} from '../src/planet-characters.js';
import {createPierPerformance} from '../src/pier-performance.js';
import {createPierStage} from '../src/pier-stage.js';

test('six physical letter IDs follow their sole owner, and the two real palms meet in a spherical pose',async()=>{
  const scene=new Scene(),make=makeCast();
  const hero=make({accessory:'mail',scale:.34}),zhou=make({variant:'pier',scale:.309});
  const up=new Vector3(.2,.9,.35).normalize(),q=new Quaternion().setFromUnitVectors(new Vector3(0,1,0),up);
  scene.add(hero.root,zhou.root);
  zhou.root.position.copy(up).multiplyScalar(18);
  zhou.root.quaternion.copy(q);
  hero.root.position.copy(zhou.root.position).add(new Vector3(0,0,.35).applyQuaternion(q));
  hero.root.quaternion.copy(q).multiply(new Quaternion().setFromAxisAngle(new Vector3(0,1,0),Math.PI));
  const performance=createPierPerformance();performance.sync({run:'stage',accepted:false});
  const stage=createPierStage(scene,{hero,zhou,performance});
  const done=performance.accept();
  for(let i=0;i<46;i++) performance.update(.05);
  for(let frame=0;frame<3;frame++){stage.prepare(1);hero.pose();zhou.pose();stage.update();}
  const transfer=stage.snapshot();
  assert.equal(transfer.phase,'offer');
  assert.ok(transfer.handSeparation<.015,`actual palms ${transfer.handSeparation}`);
  assert.equal(new Set(transfer.letters.map(x=>x.id)).size,6);
  assert.equal(transfer.letters.filter(x=>x.owner==='npc-right').length,5);
  performance.skip();assert.equal(await done,true);stage.prepare(2);stage.update();
  assert.equal(stage.snapshot().letters.filter(x=>x.owner==='bag'&&!x.visible).length,5);
  assert.equal(stage.snapshot().owners.pier,'tray');
});
