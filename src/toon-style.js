import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

// This ramp supplies a lighting signal; the combined direct and ambient light
// is reduced to two painted tones below. Hues remain the Hong Kong palette.
const ramp = new THREE.DataTexture(new Uint8Array([76, 157, 250]), 3, 1, THREE.RedFormat);
ramp.magFilter = THREE.NearestFilter;
ramp.minFilter = THREE.NearestFilter;
ramp.generateMipmaps = false;
ramp.needsUpdate = true;

// One live world shares these uniforms across scenery, clothes and hair.
const atmosphere = { value: new THREE.Vector3() };
export function setToonAtmosphere(night, rain, dusk) {
  atmosphere.value.set(night, rain, dusk);
}

export function createToonMaterial(options = {}) {
  const { surface = 'soft', ...parameters } = options;
  const material = new THREE.MeshToonMaterial({ gradientMap: ramp, ...parameters });
  const strength = surface === 'skin' ? new THREE.Vector2(0, 0) : surface === 'plaster' ? new THREE.Vector2(0.12, 0.022)
    : surface === 'foliage' ? new THREE.Vector2(0.045, 0.009)
    : surface === 'landscape' ? new THREE.Vector2(0.035, 0.008) : new THREE.Vector2(0.045, 0.012);
  material.userData.paintSurface = surface;
  // Broad cel shadows and restrained pigment keep the shapes like a painted
  // animation background rather than glossy plastic or noisy photographic walls.
  material.onBeforeCompile = shader => {
    shader.uniforms.paintStrength = { value: strength };
    shader.uniforms.paintShadow = { value: surface === 'skin' ? .74 : .56 };
    shader.uniforms.paintAtmosphere = atmosphere;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
varying vec3 vPaintPoint;
varying float vPaintSeed;
varying float vNightGlow;
#ifdef USE_INSTANCING
attribute float nightGlow;
#endif`);
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
// Instance-local coordinates keep plaster attached to each wall, including
// buildings laid radially over the planet. Moving vehicles do not crawl in grain.
vec3 paintScale;
#ifdef USE_INSTANCING
  vNightGlow = nightGlow;
  paintScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vPaintSeed = dot(instanceMatrix[3].xyz, vec3(0.73, 1.17, 0.41));
#else
  vNightGlow = 0.0;
  paintScale = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  vPaintSeed = 0.0;
#endif
vPaintPoint = position * paintScale;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vPaintPoint;
varying float vPaintSeed;
varying float vNightGlow;
uniform vec3 paintAtmosphere;
uniform float paintShadow;
uniform vec2 paintStrength;
float paintHash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float paintNoise(vec3 p) {
  vec3 cell = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(paintHash(cell), paintHash(cell + vec3(1.,0.,0.)), f.x),
        mix(paintHash(cell + vec3(0.,1.,0.)), paintHash(cell + vec3(1.,1.,0.)), f.x), f.y),
    mix(mix(paintHash(cell + vec3(0.,0.,1.)), paintHash(cell + vec3(1.,0.,1.)), f.x),
        mix(paintHash(cell + vec3(0.,1.,1.)), paintHash(cell + vec3(1.,1.,1.)), f.x), f.y), f.z);
}`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
vec3 paintPoint = vPaintPoint + vec3(vPaintSeed, vPaintSeed * 0.37, vPaintSeed * 0.71);
float paintWash = paintNoise(paintPoint * vec3(3.1, 1.25, 3.1)) - 0.5;
float paintGrain = paintNoise(paintPoint * 86.0) - 0.5;
vec3 paintFootprint = fwidth(vPaintPoint) * 86.0;
float grainVisibility = 1.0 - smoothstep(0.45, 1.4, max(max(paintFootprint.x, paintFootprint.y), paintFootprint.z));
diffuseColor.rgb *= 1.0 + paintWash * paintStrength.x + paintGrain * paintStrength.y * grainVisibility;
// Occasional incomplete plaster/brick marks: anchored in the wall, never a
// repeating tiled texture across every facade or a screen-space grain filter.
vec3 paintNormal=normalize(cross(dFdx(vPaintPoint),dFdy(vPaintPoint)));
vec2 wall=abs(paintNormal.z)>abs(paintNormal.x)?paintPoint.xy:paintPoint.zy;
vec2 cell=floor(wall*vec2(2.1,3.2)), tile=fract(wall*vec2(2.1,3.2));
float scratchSeed=paintHash(vec3(cell,vPaintSeed));
float strokeWidth=clamp(max(fwidth(tile.x),fwidth(tile.y))*.65,.008,.035);
float horizontal=(1.0-smoothstep(strokeWidth,strokeWidth*2.,abs(tile.y-.30)))
  *step(.18,tile.x)*(1.-step(.72,tile.x));
float vertical=(1.0-smoothstep(strokeWidth,strokeWidth*2.,abs(tile.x-.18)))
  *step(.30,tile.y)*(1.-step(.57,tile.y));
float marks=max(horizontal,vertical)*step(.945,scratchSeed)*step(.10,paintStrength.x)
  *(1.-smoothstep(.07,.20,max(fwidth(wall.x),fwidth(wall.y))));
diffuseColor.rgb*=1.-marks*.35;`);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      `#include <lights_fragment_end>
// Quantize the complete illumination, including hemisphere fill and the
// filtered shadow map. Quantizing each lamp alone leaves a smooth plastic wash.
vec3 paintedIrradiance = (reflectedLight.directDiffuse * 0.60
  + reflectedLight.indirectDiffuse * 0.72) / max(material.diffuseColor, vec3(0.0001));
float paintedLight = dot(paintedIrradiance, vec3(0.2126, 0.7152, 0.0722));
float paintedAA = clamp(fwidth(paintedLight) * 0.6, 0.002, 0.012);
float paintedTone = mix(paintShadow, 0.98, smoothstep(0.65 - paintedAA, 0.65 + paintedAA, paintedLight));
reflectedLight.directDiffuse = material.diffuseColor * paintedTone;
vec3 twilight = vec3(1.04, 0.94, 0.83);
vec3 moonlight = mix(vec3(0.16, 0.23, 0.39), vec3(0.40, 0.49, 0.67), step(0.8, paintedTone));
vec3 daylight = vec3(paintedTone) * mix(vec3(1.), twilight, paintAtmosphere.z * .32);
vec3 paintedWeather = mix(daylight, moonlight, paintAtmosphere.x);
paintedWeather *= mix(1.0, .84, paintAtmosphere.y);
reflectedLight.directDiffuse = material.diffuseColor * paintedWeather;
// Explicit window instances light up, without turning amber masonry into lamps.
float lamplight = smoothstep(.12, .68, paintAtmosphere.x) * vNightGlow;
reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, vec3(1.0, .66, .30), lamplight * .92);
reflectedLight.indirectDiffuse = vec3(0.0);`
    );
  };
  material.customProgramCacheKey = () => 'harbour-painted-cel-v6-skin';
  material.defaultAttributeValues = { nightGlow: [0] };
  return material;
}

// Bake only selected structural edges into one line draw call per batch.
// Matrices are the same ones used for instancing, so ink follows the globe.
export function createInkEdges(geometry, matrices, { color = '#303634', opacity = 0.84, wobble = 0.0055, width = 1.1 } = {}) {
  const edges = new THREE.EdgesGeometry(geometry, 38);
  const source = edges.getAttribute('position');
  const positions = [];
  const colors = [];
  const start = new THREE.Vector3();
  const end = new THREE.Vector3();
  const point = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const side = new THREE.Vector3();
  const previous = new THREE.Vector3();
  const bounds = new THREE.Box3();
  const up = new THREE.Vector3(0, 1, 0);
  const east = new THREE.Vector3(1, 0, 0);
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const noise = seed => {
    const value = Math.sin(seed * 91.345 + 17.431) * 47453.5453;
    return value - Math.floor(value);
  };
  function segment(a, b, shade) {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    colors.push(shade, shade, shade, shade, shade, shade);
  }
  for (const matrix of matrices) {
    bounds.copy(geometry.boundingBox).applyMatrix4(matrix);
    for (let i = 0; i < source.count; i += 2) {
      start.fromBufferAttribute(source, i).applyMatrix4(matrix);
      end.fromBufferAttribute(source, i + 1).applyMatrix4(matrix);
      direction.subVectors(end, start);
      const length = direction.length();
      if (length < 1e-7) continue;
      direction.divideScalar(length);
      side.crossVectors(direction, Math.abs(direction.y) > 0.9 ? east : up).normalize();
      const seed = start.x * 3.31 + start.y * 7.17 + start.z * 5.71 + i * 0.19;
      const sections = Math.max(2, Math.min(7, Math.ceil(length / 0.45)));
      previous.copy(start);
      for (let section = 1; section <= sections; section++) {
        const amount = section / sections;
        point.lerpVectors(start, end, amount);
        if (section < sections) point.addScaledVector(side, (noise(seed + section) - 0.5) * wobble * 2 * Math.sin(amount * Math.PI));
        // Endpoints remain exact; interior strokes never expand the source bounds.
        point.clamp(bounds.min, bounds.max);
        segment(previous, point, 0.88 + noise(seed + section * 1.7) * 0.22);
        previous.copy(point);
      }
      // A short second pencil pass on occasional major edges gives the drawing
      // some hand pressure without turning the scene into a wireframe.
      if (length > 0.7 && noise(seed + 0.7) > 0.62) {
        previous.lerpVectors(start, end, 0.18).addScaledVector(side, wobble * 1.4).clamp(bounds.min, bounds.max);
        point.lerpVectors(start, end, 0.69).addScaledVector(side, wobble * 0.7).clamp(bounds.min, bounds.max);
        segment(previous, point, 1.35);
      }
    }
  }
  edges.dispose();
  const strokes = new LineSegmentsGeometry();
  strokes.setPositions(positions);
  strokes.setColors(colors);
  strokes.computeBoundingSphere();
  // Native WebGL lines are one device pixel wide and disappear on high-DPI
  // screens. Screen-space quads keep the same pen weight in CSS pixels.
  const material = new LineMaterial({ color, vertexColors: true, linewidth: width, worldUnits: false, transparent: true, opacity, depthWrite: false });
  const lines = new LineSegments2(strokes, material);
  lines.userData.handDrawnInk = true;
  // LineSegments2 inherits Mesh; its visual quads are never camera obstacles.
  lines.userData.cameraObstacle = false;
  return lines;
}

