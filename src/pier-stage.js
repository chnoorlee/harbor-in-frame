import * as THREE from 'three';
import { createToonMaterial } from './toon-style.js';

/** One physical object for each story letter, moved between explicit owners. */
export function createPierStage(scene, { hero, zhou, performance }) {
  const group = new THREE.Group(); group.name = 'pier-six-story-letters';
  group.userData.cameraObstacle = false; scene.add(group);
  const paper = createToonMaterial({color:0xe8d9b3,surface:'paper'});
  const edge = createToonMaterial({color:0xa88b70,surface:'paper'});
  const stamp = createToonMaterial({color:0xa4554c,surface:'paper'});
  const letters = ['pier','tram','blue','market','peak','lighthouse'].map((id,index) => {
    const root = new THREE.Group(); root.name = 'letter-'+id; root.userData.letterId=id;
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(.074,.003,.108),paper); root.add(sheet);
    const fold = new THREE.Mesh(new THREE.BoxGeometry(.064,.001,.0012),edge); fold.position.set(0,.002,.009);root.add(fold);
    const seal = new THREE.Mesh(new THREE.BoxGeometry(.012,.001,.015),stamp);seal.position.set(.021,.002,-.032);root.add(seal);
    if(id==='pier') {
      // Both paper halves belong to this one letter object. The fold has a
      // physical edge pivot so the reading action actually opens the sheet.
      const hinge=new THREE.Group();hinge.name='pier-paper-hinge';hinge.position.set(0,.0035,-.054);root.add(hinge);
      const leaf=new THREE.Mesh(new THREE.BoxGeometry(.074,.002,.108),paper);
      leaf.position.set(0,.001,.054);hinge.add(leaf);
      // Restrained ink strokes on the inside become visible as the leaf opens.
      for(let line=0;line<5;line++) {
        const width=.047-(line%3)*.004;
        const ink=new THREE.Mesh(new THREE.BoxGeometry(width,.0006,.0011),edge);
        ink.position.set(-.006+(line%2)*.002,-.0014,-.030+line*.013);leaf.add(ink);
      }
      const outerSeal=new THREE.Mesh(seal.geometry,stamp);outerSeal.position.set(.021,.0025,.076);hinge.add(outerSeal);
      root.userData.foldHinge=hinge;
    }
    root.userData.bundleIndex=index;group.add(root);return root;
  });
  const tray = new THREE.Object3D(), bundleTray = new THREE.Object3D();
  tray.name='zhou-letter-tray'; bundleTray.name='zhou-outgoing-tray';
  zhou.root.add(tray,bundleTray);
  // The paper rests on the existing low work counter, beside Zhou's left hip.
  tray.position.set(-.43,.94,.18);bundleTray.position.set(-.43,.97,.18);
  const board=new THREE.Mesh(new THREE.BoxGeometry(.16,.014,.15),createToonMaterial({color:0x84684f,surface:'wood'}));
  board.name='letter-rest';group.add(board);
  for(const x of [-.06,.06]) for(const z of [-.055,.055]) {
    const leg=new THREE.Mesh(new THREE.BoxGeometry(.013,.28,.013),board.material);
    leg.position.set(x,-.14,z);board.add(leg);
  }
  const up=new THREE.Vector3(),front=new THREE.Vector3(),right=new THREE.Vector3(),read=new THREE.Vector3();
  const meet=new THREE.Vector3(),hand=new THREE.Vector3(),bag=new THREE.Vector3(),q=new THREE.Quaternion();
  const rotation=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI*.12);
  let state=performance.snapshot;
  function prepare(time, contactReady=true) {
    state=performance.snapshot;
    zhou.root.updateMatrixWorld(true);hero.root.updateMatrixWorld(true);
    up.set(0,1,0).applyQuaternion(zhou.root.quaternion);
    front.set(0,0,1).applyQuaternion(zhou.root.quaternion);
    right.set(1,0,0).applyQuaternion(zhou.root.quaternion);
    read.copy(zhou.root.position).addScaledVector(up,.40).addScaledVector(front,.14);
    zhou.rig.arms[1].getWorldPosition(meet); hero.rig.arms[1].getWorldPosition(hand);
    meet.lerp(hand,.5).addScaledVector(up,-.035);
    const phase=state.phase;
    const reading=['unfold','read','respond'].includes(phase);
    const transfer=['putaway','collect','offer','receive','stow'].includes(phase);
    const zTargets={},hTargets={};
    if(phase==='retrieve') zTargets.left=tray.getWorldPosition(new THREE.Vector3());
    if(reading) {zTargets.left=read.clone().addScaledVector(right,-.04);zTargets.right=read.clone().addScaledVector(right,.04);}
    if(phase==='putaway') zTargets.left=read.clone().addScaledVector(right,-.04).lerp(tray.getWorldPosition(new THREE.Vector3()),state.fraction);
    if(phase==='collect') zTargets.right=bundleTray.getWorldPosition(new THREE.Vector3());
    if(['offer','receive','stow'].includes(phase) && contactReady) {
      zTargets.right=meet.clone(); hTargets.right=meet.clone();
      if(phase==='offer') zTargets.right=bundleTray.getWorldPosition(new THREE.Vector3()).lerp(meet,THREE.MathUtils.smoothstep(state.fraction,0,.65));
      if(phase==='stow') {
        hero.handAnchors.bag.getWorldPosition(bag);
        hTargets.right.lerp(bag,THREE.MathUtils.smoothstep(state.fraction,0,1));
      }
    }
    zhou.setPerformance({kind:reading?'read':transfer?'offer':phase==='retrieve'?'operate':phase==='idle'?'idle':'listen',
      weight:1,time,handTargets:zTargets});
    zhou.setExpression({time,read:reading?1:0,lookPitch:reading?.3:0,smile:phase==='respond'?.35:.1});
    if(transfer) hero.setPerformance({kind:'receive',weight:1,time,handTargets:hTargets});
    return state;
  }
  function update() {
    zhou.root.updateMatrixWorld(true);hero.root.updateMatrixWorld(true);
    const owners={tray,'bundle-tray':bundleTray,'npc-left':zhou.handAnchors.left,
      'npc-right':zhou.handAnchors.right,'hero-right':hero.handAnchors.right,bag:hero.handAnchors.bag};
    for(const letter of letters) {
      const owner=state.owners[letter.userData.letterId],anchor=owners[owner];
      letter.userData.owner=owner;
      letter.visible=Boolean(anchor)&&owner!=='bag'&&!owner.startsWith('recipient-');
      if(!anchor) continue;
      anchor.getWorldPosition(letter.position);anchor.getWorldQuaternion(q);
      letter.quaternion.copy(q).multiply(rotation);
      if(letter.userData.letterId!=='pier') letter.position.addScaledVector(up,(letter.userData.bundleIndex-1)*.0035);
      const hinge=letter.userData.foldHinge;
      if(hinge) {
        const open=state.phase==='unfold'?THREE.MathUtils.smoothstep(state.fraction,0,1)
          : ['read','respond'].includes(state.phase)?1
          : state.phase==='putaway'?1-THREE.MathUtils.smoothstep(state.fraction,0,1):0;
        hinge.rotation.x=THREE.MathUtils.lerp(-.035,-Math.PI+.14,open);
        letter.userData.openFraction=open;
      }
    }
    tray.getWorldPosition(board.position);board.position.addScaledVector(up,-.014);board.quaternion.copy(zhou.root.quaternion);
  }
  function snapshot() {
    zhou.handAnchors.right.getWorldPosition(hand);hero.handAnchors.right.getWorldPosition(bag);
    return {phase:state.phase,owners:{...state.owners},handSeparation:hand.distanceTo(bag),
      letters:letters.map(letter=>({id:letter.userData.letterId,owner:letter.userData.owner,visible:letter.visible,
        ...(letter.userData.foldHinge?{openFraction:letter.userData.openFraction}:{} )}))};
  }
  return {prepare,update,snapshot};
}
