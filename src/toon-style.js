import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

// Seven values supply the light signal. The final paint treatment preserves
// broad planes and a controlled half-tone instead of a binary cel threshold.
const ramp = new THREE.DataTexture(new Uint8Array([38, 68, 105, 146, 183, 219, 250]), 7, 1, THREE.RedFormat);
ramp.magFilter = THREE.NearestFilter;
ramp.minFilter = THREE.NearestFilter;
ramp.generateMipmaps = false;
ramp.needsUpdate = true;

// One live world shares these uniforms across scenery, clothes and hair.
const atmosphere = { value: new THREE.Vector3() };
export function setToonAtmosphere(night, rain, dusk) {
  atmosphere.value.set(night, rain, dusk);
}

// Frequencies are in the surface's rest space. Elongated cloth and hair marks
// differ from blocky plaster and clustered foliage without separate textures.
export const PAINT_SURFACES = Object.freeze({
  soft:      { strength: [.080, .018], wash: [5.0, 2.8, 5.0], bristle: [31, 8, 24], shadow: .58 },
  skin:      { strength: [.035, .005], wash: [8.0, 5.5, 7.0], bristle: [22, 12, 18], shadow: .57 },
  cloth:     { strength: [.115, .020], wash: [7.0, 2.8, 6.0], bristle: [46, 6, 30], shadow: .49 },
  hair:      { strength: [.120, .024], wash: [9.0, 2.5, 7.0], bristle: [55, 5, 38], shadow: .59 },
  wood:      { strength: [.145, .023], wash: [1.4, 9.0, 8.0], bristle: [4, 48, 31], shadow: .57 },
  paper:     { strength: [.040, .006], wash: [4.0, 5.0, 4.0], bristle: [22, 24, 16], shadow: .71 },
  plaster:   { strength: [.180, .025], wash: [2.6, 1.7, 2.6], bristle: [16, 7, 15], shadow: .53 },
  foliage:   { strength: [.120, .014], wash: [5.8, 6.5, 5.4], bristle: [16, 13, 17], shadow: .59 },
  landscape: { strength: [.085, .012], wash: [2.3, 1.1, 2.3], bristle: [15, 5, 16], shadow: .62 },
});

export function createToonMaterial(options = {}) {
  const { surface = 'soft', ...parameters } = options;
  const material = new THREE.MeshToonMaterial({ ...parameters, gradientMap: ramp });
  const finish = PAINT_SURFACES[surface] ?? PAINT_SURFACES.soft;
  const strength = new THREE.Vector2(...finish.strength);
  material.userData.paintSurface = surface;
  material.userData.paintCoordinates = 'bind-position';
  // Capture rest-space coordinates before morphs and skinning. The coordinates
  // interpolate with the same final triangles as skin, shadow and depth, so a
  // painted sleeve bends with its elbow rather than sliding through world noise.
  material.onBeforeCompile = shader => {
    shader.uniforms.paintStrength = { value: strength };
    shader.uniforms.paintWashScale = { value: new THREE.Vector3(...finish.wash) };
    shader.uniforms.paintBristleScale = { value: new THREE.Vector3(...finish.bristle) };
    shader.uniforms.paintShadow = { value: finish.shadow };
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
uniform vec3 paintWashScale;
uniform vec3 paintBristleScale;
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
    shader.fragmentShader = shader.fragmentShader.replace('#include <gradientmap_pars_fragment>', `
uniform sampler2D gradientMap;
vec3 getGradientIrradiance(vec3 surfaceNormal, vec3 lightDirection) {
  float coordinate=clamp(dot(surfaceNormal,lightDirection)*.5+.5,0.,1.)*6.;
  float lower=floor(coordinate);
  float upper=min(6.,lower+1.);
  float low=texture2D(gradientMap,vec2((lower+.5)/7.,.5)).r;
  float high=texture2D(gradientMap,vec2((upper+.5)/7.,.5)).r;
  // Flat centers and broad joins preserve chosen paint values without stripes
  // when a rounded cheek or elbow crosses one of the seven light levels.
  return vec3(mix(low,high,smoothstep(.08,.92,fract(coordinate))));
}`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
vec3 paintPoint = vPaintPoint + vec3(vPaintSeed, vPaintSeed * 0.37, vPaintSeed * 0.71);
float paintWash = paintNoise(paintPoint * paintWashScale) - 0.5;
float paintGrain = paintNoise(paintPoint * paintBristleScale) - 0.5;
vec3 paintFootprint = fwidth(vPaintPoint) * paintBristleScale;
float grainVisibility = 1.0 - smoothstep(0.45, 1.4, max(max(paintFootprint.x, paintFootprint.y), paintFootprint.z));
// Low-frequency loaded-brush planes carry most of the effect. Fine bristles
// are subordinate and disappear once their footprint would alias.
float paintPlane = smoothstep(-.13, .13, paintWash) - .5;
float dryBristle = smoothstep(-.08, .12, paintGrain) - .5;
float pigment = paintPlane * paintStrength.x + dryBristle * paintStrength.y * grainVisibility;
diffuseColor.rgb *= 1.0 + pigment;
diffuseColor.rgb += vec3(.012, .005, -.009) * paintPlane * paintStrength.x;`);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      `#include <lights_fragment_end>
// Retain coherent shadow / half-tone / light planes, with broad transitions
// across cheeks and cloth. The material itself supplies the painterly style.
// The key light describes the form. Ambient color supports the shadow without
// pushing every normal into the same half-tone plateau.
vec3 paintedIrradiance = (reflectedLight.directDiffuse * 0.90
  + reflectedLight.indirectDiffuse * 0.32) / max(material.diffuseColor, vec3(0.0001));
float paintedLight = dot(paintedIrradiance, vec3(0.2126, 0.7152, 0.0722));
float halfTone = smoothstep(.22, .53, paintedLight);
float lightTone = smoothstep(.52, .89, paintedLight);
float paintedTone = mix(paintShadow, .82, halfTone) + .18 * lightTone;
float lightWeight = clamp(halfTone * .66 + lightTone * .34, 0., 1.);
vec3 lightTemperature = mix(vec3(.80, .88, 1.01), vec3(1.035, 1.0, .91), lightWeight);
vec3 twilight = vec3(1.04, 0.94, 0.83);
vec3 moonlight = mix(vec3(0.18, 0.24, 0.38), vec3(0.43, 0.51, 0.66), lightWeight);
vec3 daylight = vec3(paintedTone) * lightTemperature * mix(vec3(1.), twilight, paintAtmosphere.z * .32);
vec3 paintedWeather = mix(daylight, moonlight, paintAtmosphere.x);
paintedWeather *= mix(1.0, .84, paintAtmosphere.y);
reflectedLight.directDiffuse = material.diffuseColor * paintedWeather;
// Explicit window instances light up, without turning amber masonry into lamps.
float lamplight = smoothstep(.12, .68, paintAtmosphere.x) * vNightGlow;
reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, vec3(1.0, .66, .30), lamplight * .92);
reflectedLight.indirectDiffuse = vec3(0.0);`
    );
  };
  material.customProgramCacheKey = () => 'harbour-oil-planes-v2';
  material.defaultAttributeValues = { nightGlow: [0] };
  return material;
}

// Bake only selected structural edges into one line draw call per batch.
// Matrices are the same ones used for instancing, so ink follows the globe.
export function createInkEdges(geometry, matrices, { color = '#566258', opacity = 0.56, wobble = 0.0045, width = .85 } = {}) {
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
        // Leave occasional interior passages unpainted; retain every endpoint
        // so the important architectural corners remain clearly located.
        if (section === 1 || section === sections || noise(seed + section * 2.1) < .83) {
          segment(previous, point, 0.88 + noise(seed + section * 1.7) * 0.22);
        }
        previous.copy(point);
      }
      // A short second pencil pass on occasional major edges gives the drawing
      // some hand pressure without turning the scene into a wireframe.
      if (length > 0.7 && noise(seed + 0.7) > 0.87) {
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
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPaintEdgeDepth;');
    shader.vertexShader = shader.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\nvPaintEdgeDepth = max(0.0, -mvPosition.z);');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vPaintEdgeDepth;');
    shader.fragmentShader = shader.fragmentShader.replace('gl_FragColor = vec4( diffuseColor.rgb, alpha );',
      'gl_FragColor = vec4( diffuseColor.rgb, alpha * (1.0 - .72 * smoothstep(5.0, 26.0, vPaintEdgeDepth)) );');
  };
  material.customProgramCacheKey = () => 'harbour-selective-painted-edges-v1';
  const lines = new LineSegments2(strokes, material);
  lines.userData.handDrawnInk = true;
  // LineSegments2 inherits Mesh; its visual quads are never camera obstacles.
  lines.userData.cameraObstacle = false;
  return lines;
}

