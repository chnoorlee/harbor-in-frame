import * as THREE from 'three';
import { RADIUS, normalAt, stops } from './planet-map.js';
import { harbourShoreAt } from './harbour-sites.js';
import { setToonAtmosphere } from './toon-style.js';
import { weatherTarget } from './weather-state.js';

const UP = new THREE.Vector3(0, 1, 0);
const FACE = new THREE.Vector3(0, 0, 1);
const noise = i => { const n = Math.sin(i * 127.1 + 31.7) * 43758.5453; return n - Math.floor(n); };

// These are flat painted marks, sharing the scene's depth buffer; weather never
// adds collision surfaces or changes the routes across the little planet.
export function createHarbourAtmosphere(scene, { sky, groundRadius, surfaceRadius }) {
  const root = new THREE.Group();
  root.name = 'harbour-weather';
  const pose = new THREE.Object3D();
  function marks(name, geometry, entries, color) {
    const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(geometry, material, entries.length);
    mesh.name = name;
    mesh.userData.cameraObstacle = false;
    for (const [i, item] of entries.entries()) {
      pose.position.copy(item.normal).multiplyScalar(item.radius);
      pose.quaternion.setFromUnitVectors(FACE, item.normal);
      pose.scale.set(item.width, item.length, 1);
      pose.updateMatrix();
      mesh.setMatrixAt(i, pose.matrix);
      if (item.color) mesh.setColorAt(i, new THREE.Color(item.color));
    }
    root.add(mesh);
    return mesh;
  }

  const reflections = [];
  for (let bank = 0; bank < 2; bank++) for (let tower = 0; tower < 14; tower++) {
    const lon = -48 + tower * 7 + bank * 2;
    const shore = harbourShoreAt(lon);
    for (let row = 0; row < 9; row++) {
      const normal = normalAt(lon + (noise(tower * 39 + row) - .5) * .9,
        bank ? shore.north - 2 - row * .64 : shore.south + 2 + row * .64);
      if (surfaceRadius(normal) > RADIUS + .015) continue;
      reflections.push({normal, radius:RADIUS + .025, width:.12 + noise(row + tower * 13) * .39,
        length:.016 + noise(row + tower * 7) * .025, color: tower % 3 ? '#f4bc76' : '#8ac3c8'});
    }
  }
  const harbor = marks('painted-harbour-reflections', new THREE.PlaneGeometry(1, 1), reflections, '#ffffff');
  const paving = [];
  for (const stop of stops) for (let i = 0; i < 8; i++) {
    const normal = normalAt(stop.lon + (noise(i + stop.lon) - .5) * 5,
      stop.lat + (noise(i + stop.lat) - .5) * 4);
    paving.push({normal, radius:groundRadius(normal) + .012,
      width:.09 + noise(i + 12) * .19, length:.035 + noise(i + 22) * .07});
  }
  const puddles = marks('wet-paving', new THREE.CircleGeometry(.5, 9), paving, '#a2bfbd');
  const pools = stops.map(stop => {
    const normal = normalAt(stop.lon + 1.8, stop.lat - 1.2);
    return {normal, radius:groundRadius(normal) + .014, width:.42, length:.32};
  });
  const lamps = marks('warm-pavement-light', new THREE.CircleGeometry(.5, 12), pools, '#f1bf7b');

  const vertices = [], phases = [], endpoints = [];
  for (let i = 0; i < 440; i++) for (let end = 0; end < 2; end++) {
    vertices.push((noise(i * 3) - .5) * 8, 0, (noise(i * 3 + 1) - .5) * 8);
    phases.push(noise(i * 3 + 2));
    endpoints.push(end);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('phase', new THREE.Float32BufferAttribute(phases, 1));
  geometry.setAttribute('endpoint', new THREE.Float32BufferAttribute(endpoints, 1));
  const rainMaterial = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false,
    uniforms:{time:{value:0}, opacity:{value:0}, tint:{value:new THREE.Color('#cee0dc')}},
    vertexShader:`attribute float phase, endpoint; uniform float time;
      void main(){ vec3 p=position; float fall=fract(phase-time*.64);
        p.y=fall*5.5+endpoint*.115; p.x+=fall*.30+endpoint*.012;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader:`uniform vec3 tint; uniform float opacity;
      void main(){
        gl_FragColor=vec4(tint,opacity);
        #include <colorspace_fragment>
      }`,
  });
  const rain = new THREE.LineSegments(geometry, rainMaterial);
  rain.name = 'local-rain';
  rain.frustumCulled = false;
  rain.userData.cameraObstacle = false;
  root.add(rain);
  root.traverse(object => { object.userData.cameraObstacle = false; });
  scene.add(root);

  const palette = {
    skyColor:['#68bdb9','#b4afa3','#182b45','#546d7b'],
    cloudColor:['#a4e3d2','#e0c6a5','#34485f','#7d939b'],
    contourColor:['#6ca9a5','#aaa591','#1b3049','#627782'],
  };
  for (const key in palette) palette[key] = palette[key].map(color => new THREE.Color(color));
  const state = {night:0, rain:0, dusk:0};
  let initialized = false;
  function update(delta, flags = {}) {
    const target = weatherTarget(flags.atmosphere, flags.completed?.length ?? 0);
    const blend = initialized ? 1 - Math.exp(-2.5 * Math.max(0, delta)) : 1;
    initialized = true;
    for (const key of ['night','rain','dusk']) state[key] = THREE.MathUtils.lerp(state[key], target[key], blend);
    setToonAtmosphere(state.night, state.rain, state.dusk);
    for (const key in palette) {
      const [day,dusk,night,overcast] = palette[key];
      sky[key].value.copy(day).lerp(dusk, state.dusk * .48).lerp(night, state.night)
        .lerp(overcast, state.rain * (1 - state.night * .8) * .56);
    }
    scene.background.copy(sky.skyColor.value);
    harbor.material.opacity = state.night * (.33 + state.rain * .13);
    puddles.material.opacity = state.rain * (.16 + state.night * .10);
    lamps.material.opacity = state.night * .22;
    if (flags.motion !== false) rainMaterial.uniforms.time.value += delta;
    rainMaterial.uniforms.opacity.value = state.rain * .36;
    rain.visible = state.rain > .01 && flags.motion !== false && Boolean(flags.actorPosition);
    if (flags.actorPosition) rain.position.copy(flags.actorPosition);
    if (flags.actorNormal) rain.quaternion.setFromUnitVectors(UP, flags.actorNormal);
    return state;
  }
  return {update, state, root};
}
