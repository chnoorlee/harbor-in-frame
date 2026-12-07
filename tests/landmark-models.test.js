import test from 'node:test';
import assert from 'node:assert/strict';
import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshToonMaterial, Scene, Vector3 } from 'three';
import { addHarbourLandmarks } from '../src/harbour-models.js';
import { HARBOUR_SITES } from '../src/harbour-sites.js';
import { createCameraObstacles } from '../src/camera-obstacles.js';
import { BODY_HEIGHT, COLLISION_HEIGHT, NAVIGATION_RADIUS, STEP_HEIGHT } from '../src/character-metrics.js';
import { createPlanetWorld } from '../src/planet-world.js';
import { createStreetNavigation } from '../src/street-navigation.js';
import { normalAt, RADIUS } from '../src/planet-map.js';
import { greatCircleLeg, sampleLeg } from '../src/harbour-navigation.js';

// Build the authored local shapes through the same public facade interface used
// by the spherical world, so voids are tested from geometry rather than metadata.
const locations=new Map();
const material=new MeshToonMaterial();
const key=(lon,lat)=>`${lon},${lat}`;
function place(lon,lat) {
  const group=new Group();
  locations.set(key(lon,lat),group);
  return group;
}
function bind(lon,lat) {
  const group=locations.get(key(lon,lat));
  function box(x,y,z,w,h,d,_color,yaw=0,ground=false) {
    const mesh=new Mesh(new BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z);
    mesh.rotation.y=yaw;
    mesh.userData.walkableSurface=ground;
    group.add(mesh);
    return mesh;
  }
  return {
    box,
    window:(...args)=>{ const mesh=box(...args); mesh.userData.nightGlow=1; return mesh; },
    drum:(x,y,z,top,bottom,h)=>{
      const mesh=new Mesh(new CylinderGeometry(top,bottom,h,10),material);
      mesh.position.set(x,y,z); group.add(mesh);
    },
    roof:box,
  };
}
addHarbourLandmarks(bind,place);

function landmark(id) {
  const site=HARBOUR_SITES.find(item=>item.id===id);
  const group=locations.get(key(site.lon,site.lat));
  const scene=new Scene(); scene.add(group);
  return {group,obstacles:createCameraObstacles(scene,{radius:.065,minDistance:.1})};
}

test('the suspended HSBC stacks keep a person-sized route through the public ground floor',()=>{
  const {group,obstacles}=landmark('hsbc-main-building');
  const up=new Vector3(0,1,0);
  for(let z=-1.5;z<=1.5;z+=.1) {
    assert.ok(obstacles.canOccupy(new Vector3(0,.10,z),up,{radius:NAVIGATION_RADIUS,height:COLLISION_HEIGHT}),
      `the raised atrium must stay passable at z=${z}`);
  }
  assert.equal(obstacles.canOccupy(new Vector3(-1.03,1.05,0),up,{radius:NAVIGATION_RADIUS,height:COLLISION_HEIGHT}),false,
    'suspended offices must still be solid');
  assert.ok(group.children.some(part=>part.userData.nightGlow));
});

test('the five residential wings leave two reachable open courtyards and solid perimeter walls',()=>{
  const {group,obstacles}=landmark('monster-building');
  const up=new Vector3(0,1,0);
  for(const x of [-.68,.68]) for(let z=-.30;z<=1.8;z+=.1) {
    assert.ok(obstacles.canOccupy(new Vector3(x,.10,z),up,{radius:NAVIGATION_RADIUS,height:Math.max(BODY_HEIGHT,COLLISION_HEIGHT)}),
      `the courtyard entrance must stay open at ${x},${z}`);
  }
  for(const x of [-1.36,0,1.36]) {
    assert.equal(obstacles.canOccupy(new Vector3(x,.10,.2),up,{radius:NAVIGATION_RADIUS,height:COLLISION_HEIGHT}),false,
      'the residential wings must not become walk-through scenery');
  }
  assert.ok(group.children.filter(part=>part.userData.nightGlow).length>30);
  assert.ok(group.children.some(part=>part.userData.walkableSurface), 'the court must register its paving for foot contact');
});

test('the added districts can be reached from the ferry through the actual street architecture',()=>{
  const scene=new Scene();
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  let world;
  try { world=createPlanetWorld(scene); } finally { delete globalThis.document; }
  const obstacles=createCameraObstacles(scene,{radius:.065,minDistance:.1});
  const foot=new Vector3();
  const walkable=radial=>world.canWalk(radial)&&obstacles.canOccupy(
    foot.copy(radial).multiplyScalar(Math.max(world.surfaceRadius(radial)+STEP_HEIGHT,world.groundRadius(radial))),
    radial,{radius:NAVIGATION_RADIUS,height:COLLISION_HEIGHT});
  const navigation=createStreetNavigation(walkable);
  const from=navigation.nearestWalkable(normalAt(0,-17.3),3.5);
  for(const id of ['hsbc-main-building','monster-building']) {
    const site=HARBOUR_SITES.find(item=>item.id===id);
    const goal=navigation.nearestWalkable(normalAt(site.lon,site.lat),3.5);
    assert.ok(goal,`${id} needs an accessible approach`);
    const route=navigation.findRoute(from,goal);
    assert.ok(route.length,`${id} must be connected to the ferry district`);
    assert.ok(route.at(-1).distanceTo(goal)<1e-6);
    let previous=from;
    const point=new Vector3();
    for(const next of route) {
      const leg=greatCircleLeg(previous,next);
      const count=Math.max(1,Math.ceil(leg.angle*RADIUS/.06));
      for(let i=1;i<=count;i++) {
        sampleLeg(leg,leg.angle*i/count,point);
        assert.ok(walkable(point),`${id} route intersects scenery`);
      }
      previous=next;
    }
  }
});
