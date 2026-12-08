import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, PerspectiveCamera, Scene, ShaderLib, Vector2 } from 'three';
import { createToonMaterial, PAINT_SURFACES } from '../src/toon-style.js';
import { createInkRenderer } from '../src/ink-renderer.js';
import { createHarbourWorkProps } from '../src/harbour-work-props.js';

const compile = material => {
  const shader={vertexShader:ShaderLib.toon.vertexShader,fragmentShader:ShaderLib.toon.fragmentShader,uniforms:{}};
  material.onBeforeCompile(shader);
  return shader;
};

test('paint coordinates precede deformation and each finish preserves independent pigment controls', () => {
  const materials=Object.keys(PAINT_SURFACES).map(surface=>createToonMaterial({surface,color:'#b88252'}));
  const shaders=materials.map(compile);
  const tags=Object.keys(PAINT_SURFACES);
  for(const shader of shaders) {
    const coordinate=shader.vertexShader.indexOf('vPaintPoint = position * paintScale');
    assert.ok(coordinate>0 && coordinate<shader.vertexShader.indexOf('#include <skinning_vertex>'));
    assert.ok(coordinate<shader.vertexShader.indexOf('#include <morphtarget_vertex>'));
    assert.doesNotMatch(shader.fragmentShader,/gl_FragCoord|uniform float time/);
    assert.match(shader.fragmentShader,/grainVisibility/);
    assert.ok(shader.uniforms.paintStrength.value.y < .03);
  }
  const bristles=tag=>shaders[tags.indexOf(tag)].uniforms.paintBristleScale.value;
  assert.ok(bristles('cloth').x>bristles('cloth').y*4, 'cloth has lengthwise fold marks');
  assert.ok(bristles('hair').x>bristles('hair').y*6, 'hair has longer strands');
  assert.ok(bristles('wood').y>bristles('wood').x*6, 'wood grain follows the board direction');
  assert.ok(Math.abs(bristles('foliage').x-bristles('foliage').y)<5, 'foliage uses clustered marks');
  shaders[0].uniforms.paintStrength.value.set(0,0);
  assert.ok(shaders[1].uniforms.paintStrength.value.x>0, 'an actor finish can be edited without changing another');
  materials.forEach(material=>material.dispose());
});

test('disabling final contours renders the actual scene once and keeps target ownership', () => {
  const calls=[];
  let currentTarget={name:'caller-target'};
  const originalTarget=currentTarget;
  const renderer={
    getDrawingBufferSize(out) { return out.copy(new Vector2(640,360)); },
    getPixelRatio() { return 1; },
    getRenderTarget() { return currentTarget; },
    setRenderTarget(value) { currentTarget=value; },
    render(scene,camera) { calls.push({scene,camera,target:currentTarget}); },
  };
  const contours=createInkRenderer(renderer);
  const scene=new Scene(), camera=new PerspectiveCamera(48,16/9,.035,320);
  contours.render(scene,camera);
  assert.equal(calls.length,2);
  assert.equal(calls[0].scene,scene);
  assert.equal(currentTarget,originalTarget);
  assert.notEqual(calls[0].target,originalTarget);
  const finalMaterial=calls[1].scene.children[0].material;
  assert.doesNotMatch(finalMaterial.fragmentShader,/worldPoint|hash\(/, 'moving actors must not pass through stochastic screen contours');
  calls.length=0;
  contours.setEnabled(false);
  contours.render(scene,camera);
  assert.equal(contours.enabled,false);
  assert.deepEqual(calls,[{scene,camera,target:originalTarget}]);
  contours.dispose();
  contours.render(scene,camera);
  assert.equal(calls.length,1);
});

test('harbor work props occupy the existing counter and its rear seat, with real material variety', () => {
  const props=createHarbourWorkProps();
  const bounds=new Box3().setFromObject(props);
  assert.ok(bounds.min.x>=-.48 && bounds.max.x<=.48);
  assert.ok(bounds.min.z>=-.8 && bounds.max.z<=.30);
  assert.ok(bounds.max.y<.7, 'new work stock does not create a camera-height wall');
  for(const name of ['ticket-tray-base','ticket-clip','mooring-rope-coil','cargo-crate-floor','waiting-bench-seat']) {
    assert.ok(props.getObjectByName(name)?.isMesh, name+' is rendered geometry');
  }
  const finishes=new Set();
  props.traverse(mesh=>{ if(mesh.material?.userData.paintSurface) finishes.add(mesh.material.userData.paintSurface); });
  assert.ok(finishes.has('wood') && finishes.has('paper') && finishes.has('cloth'));
  assert.ok(props.userData.activityAnchors.ticketTray.y>.5);
  assert.ok(props.userData.activityAnchors.waitingSeat.z<-.5);
});
