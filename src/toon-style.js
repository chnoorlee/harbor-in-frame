import * as THREE from 'three';

// A shared four-step ramp keeps the original warm palette in softly painted
// blocks of light. No external textures or screen-space postprocessing needed.
const ramp = new THREE.DataTexture(new Uint8Array([52, 127, 196, 244]), 4, 1, THREE.RedFormat);
ramp.magFilter = THREE.NearestFilter;
ramp.minFilter = THREE.NearestFilter;
ramp.generateMipmaps = false;
ramp.needsUpdate = true;

export function createToonMaterial(options = {}) {
  const material = new THREE.MeshToonMaterial({ gradientMap: ramp, ...options });
  // The existing dusk rig was balanced for standard materials. Compensate
  // toon diffuse energy without changing the terrain lighting or paint hues.
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      '#include <lights_fragment_end>\nreflectedLight.directDiffuse *= 0.60;\nreflectedLight.indirectDiffuse *= 0.72;'
    );
  };
  material.customProgramCacheKey = () => 'harbour-painted-toon-v1';
  return material;
}

// Bake only selected structural edges into one line draw call per batch.
// Matrices are the same ones used for instancing, so ink follows the globe.
export function createInkEdges(geometry, matrices, { color = '#2b4647', opacity = 0.30 } = {}) {
  const edges = new THREE.EdgesGeometry(geometry, 38);
  const source = edges.getAttribute('position');
  const positions = new Float32Array(source.count * matrices.length * 3);
  const point = new THREE.Vector3();
  let cursor = 0;
  for (const matrix of matrices) {
    for (let i = 0; i < source.count; i += 1) {
      point.fromBufferAttribute(source, i).applyMatrix4(matrix);
      positions[cursor++] = point.x;
      positions[cursor++] = point.y;
      positions[cursor++] = point.z;
    }
  }
  edges.dispose();
  const strokes = new THREE.BufferGeometry();
  strokes.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  strokes.computeBoundingSphere();
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
  return new THREE.LineSegments(strokes, material);
}

