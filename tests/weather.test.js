import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene, Color, Vector3, ShaderLib} from 'three';
import {normalizeWeather, weatherTarget} from '../src/weather-state.js';
import {createHarbourAtmosphere} from '../src/harbour-atmosphere.js';
import {createToonMaterial} from '../src/toon-style.js';
import {createPlanetWorld} from '../src/planet-world.js';
import {normalAt, stops} from '../src/planet-map.js';

test('old saves default to story dusk and every weather preference stays bounded', () => {
  assert.deepEqual(normalizeWeather(), {time:'story',weather:'clear'});
  assert.deepEqual(normalizeWeather({time:'invalid',weather:'storm'}), normalizeWeather());
  assert.deepEqual(normalizeWeather({time:'night',weather:'rain'}), {time:'night',weather:'rain'});
  const stages = Array.from({length:7}, (_,i) => weatherTarget(undefined,i).night);
  assert.ok(stages.every((v,i) => v >= 0 && v <= 1 && (!i || v >= stages[i-1])));
  assert.equal(stages.at(-1), 1);
  for (const step of [-100, Infinity, NaN, 'bad', 100]) {
    assert.ok(Object.values(weatherTarget(undefined,step)).every(v => Number.isFinite(v) && v >= 0 && v <= 1));
  }
  assert.equal(weatherTarget({time:'day'},6).night,0);
  assert.equal(weatherTarget({time:'day'},6).dusk,0, 'day keeps the original untinted palette');
  assert.equal(weatherTarget({time:'night'},0).night,1);
});

test('rain follows spherical gravity, respects reduced motion and never becomes an obstacle', () => {
  const scene = new Scene(); scene.background = new Color();
  const sky = Object.fromEntries(['skyColor','cloudColor','contourColor'].map(key => [key,{value:new Color()}]));
  const weather = createHarbourAtmosphere(scene,{sky,groundRadius:()=>18,surfaceRadius:()=>18});
  const actorNormal = new Vector3(.3,.4,.5).normalize();
  const actorPosition = actorNormal.clone().multiplyScalar(18);
  const flags = {atmosphere:{time:'night',weather:'rain'},actorNormal,actorPosition};
  weather.update(0, flags);
  const rain = weather.root.getObjectByName('local-rain');
  assert.equal(rain.visible,true);
  assert.ok(new Vector3(0,1,0).applyQuaternion(rain.quaternion).distanceTo(actorNormal)<1e-6);
  assert.ok(rain.position.distanceTo(actorPosition)<1e-6);
  weather.root.traverse(object=>assert.equal(object.userData.cameraObstacle,false));
  const clock = rain.material.uniforms.time.value;
  weather.update(.1,{...flags,motion:false});
  assert.equal(rain.visible,false);
  assert.equal(rain.material.uniforms.time.value,clock);
  assert.ok(weather.root.getObjectByName('wet-paving').material.opacity > 0);
  for(let i=0;i<100;i++) weather.update(.1,{...flags,atmosphere:{time:'day',weather:'clear'}});
  assert.ok(weather.state.night<1e-8 && weather.state.rain<1e-8);
});

test('night lights are explicit window instances and weather preserves street geometry', () => {
  globalThis.document = {createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
  const scene = new Scene();
  let world;
  try { world=createPlanetWorld(scene); } finally { delete globalThis.document; }
  let lit=0, dark=0;
  scene.traverse(mesh=>{
    const glow=mesh.geometry?.getAttribute('nightGlow');
    if (!glow) return;
    assert.equal(glow.count,mesh.count);
    for(const value of glow.array) { assert.ok(value===0||value===1); value?lit++:dark++; }
  });
  assert.ok(lit>100 && dark>lit, 'only window panes glow, not whole amber facades');
  const heights=stops.map(stop=>world.groundRadius(normalAt(stop.lon,stop.lat)));
  world.animate(1,{atmosphere:{time:'night',weather:'rain'}});
  assert.deepEqual(stops.map(stop=>world.groundRadius(normalAt(stop.lon,stop.lat))),heights);
  const material=createToonMaterial();
  const shader={vertexShader:ShaderLib.toon.vertexShader,fragmentShader:ShaderLib.toon.fragmentShader,uniforms:{}};
  material.onBeforeCompile(shader);
  assert.ok(shader.uniforms.paintAtmosphere.value.x>0);
  assert.deepEqual(material.defaultAttributeValues.nightGlow,[0]);
  material.dispose();
});
