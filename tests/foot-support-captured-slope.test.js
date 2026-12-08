import test from 'node:test';
import assert from 'node:assert/strict';
import { Matrix4, Vector3 } from 'three';
import { makeCast } from '../src/planet-characters.js';
import { createFootSupport } from '../src/foot-support.js';

// Recorded at t=2.3379s in the actual harbour slow-foot capture. This was the
// 62.5mm outlier at a pavement transition, not an invented level-floor pose.
test('the captured pavement transition rejects an impossible anchor without confusing shoe height with leg reach', () => {
  const actor=makeCast()({scale:.34,accessory:'mail'});
  const normal=new Vector3(-.11827219573831345,-.413321133766321,.9028717118712719);
  const heading=new Vector3(-.9687735872355172,.2475754977781371,-.013568698343439767);
  actor.root.position.set(-2.1817443449146987,-7.624455102056445,16.655100036504066);
  actor.root.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3().crossVectors(normal,heading),normal,heading));
  const groundNormal=new Vector3(-.10858638162198991,-.45399048037987016,.8843651064185528);
  const targets=[new Vector3(-2.1773544108939897,-7.764312606072462,16.540309885394098),
    new Vector3(-2.1953236037436183,-7.585570619871582,16.679054050385563)];
  const phase=2.2938150626850025,strength=.1590346432807067;
  const pose=()=>actor.pose(0,0,0,{phase,strength,run:0});
  pose();
  actor.applyFootSupport({feet:targets.map(target=>({target,normal:groundNormal,weight:1})),pelvisOffset:-.02637817900252712});
  const residual=actor.getFootContacts()[0].clone().sub(targets[0]);
  residual.addScaledVector(groundNormal,-residual.dot(groundNormal));
  assert.ok(Math.abs(residual.length()-.06253244133389915)<1e-7,'reproduce the observed rendered-sole residual');
  pose();
  const base=actor.getFootContacts().map(point=>point.clone());
  assert.ok(base.every((point,index)=>actor.canReachFootTarget(point,normal,index)),'ordinary shoe offsets must not reject a reachable leg');
  assert.equal(actor.canReachFootTarget(targets[0],groundNormal,0),false);
  const reach=(actor.dimensions.authored.thigh+actor.dimensions.authored.shin)*actor.dimensions.scale;
  const support=createFootSupport({legReach:reach,maxPelvisDrop:.035*.34,maxPelvisRise:.035*.34});
  const querySurface=(point,up,index)=>({point:targets[index],normal:groundNormal});
  // Recover an already held anchor, not just prevent future bad touchdowns.
  for(let i=0;i<30;i++) support.update({feet:targets,normal,heading,delta:1/60,querySurface});
  support.update({feet:base,normal,heading,phase,speed:.5,delta:1/60,querySurface,canReach:actor.canReachFootTarget});
  assert.equal(support.result.feet[0].mode,'releasing');
  assert.equal(support.result.feet[0].reason,'leg-reach');
  assert.equal(support.result.feet[1].reason,'swing');
  for(let i=0;i<40;i++) {
    pose();
    support.update({feet:actor.getFootContacts(),normal,heading,phase,speed:.5,delta:1/60,querySurface,canReach:actor.canReachFootTarget});
    actor.applyFootSupport(support.result);
  }
  assert.equal(support.result.feet[0].hasAnchor,false);
  assert.ok(actor.getFootContacts()[0].distanceTo(base[0])<.001,'the impossible anchor no longer pulls the rendered leg');
  assert.ok(Math.abs(support.result.pelvisOffset)<=.035*.34,'requested compensation fits the actual skeletal limit');
});
