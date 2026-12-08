import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, BoxGeometry, EdgesGeometry, Matrix4, ShaderLib } from 'three';
import { createInkEdges, createToonMaterial } from '../src/toon-style.js';

test('paper wash stays object-local for regular meshes and scaled facade instances', () => {
  const plaster = createToonMaterial({color:'#b67155',surface:'plaster'});
  const cloth = createToonMaterial({color:'#b67155'});
  const compile = material => {
    const shader = {vertexShader:ShaderLib.toon.vertexShader,fragmentShader:ShaderLib.toon.fragmentShader,uniforms:{}};
    material.onBeforeCompile(shader);
    return shader;
  };
  const wallShader = compile(plaster), clothShader = compile(cloth);
  assert.equal(plaster.color.getHex(), cloth.color.getHex(), 'surface finish must not replace the base palette');
  assert.equal(plaster.customProgramCacheKey(), cloth.customProgramCacheKey(), 'finishes share a GPU program with independent strengths');
  assert.ok(wallShader.uniforms.paintStrength.value.x > clothShader.uniforms.paintStrength.value.x);
  assert.ok(wallShader.uniforms.paintStrength.value.y < .1, 'grain stays restrained');
  assert.match(wallShader.vertexShader, /#ifdef USE_INSTANCING/);
  assert.match(wallShader.vertexShader, /vPaintPoint = position \* paintScale/);
  assert.doesNotMatch(wallShader.fragmentShader, /gl_FragCoord|uniform float time/, 'paint cannot swim in screen space or over time');
  assert.match(wallShader.fragmentShader, /fwidth\(vPaintPoint\)/, 'distant grain must fade before it aliases');
  assert.match(wallShader.fragmentShader, /reflectedLight\.directDiffuse = material\.diffuseColor \* paintedWeather/);
  assert.match(wallShader.fragmentShader, /reflectedLight\.indirectDiffuse = vec3\(0\.0\)/, 'ambient light cannot bypass the painted illumination treatment');
  plaster.dispose(); cloth.dispose();
});

test('hand-drawn facade strokes are deterministic, segmented and keep the original solid bounds', () => {
  const geometry = new BoxGeometry(1,1,1);
  const matrices = [new Matrix4().makeScale(1.3,3.2,1.8),new Matrix4().makeTranslation(3,1,0)];
  const before = [...geometry.attributes.position.array];
  const ink = createInkEdges(geometry,matrices);
  const repeat = createInkEdges(geometry,matrices);
  const straight = new EdgesGeometry(geometry,38);
  const endpoints = lines => ['instanceStart','instanceEnd'].flatMap(name => {
    const attribute = lines.geometry.attributes[name];
    return Array.from({length:attribute.count},(_,i)=>[attribute.getX(i),attribute.getY(i),attribute.getZ(i)]).flat();
  });
  assert.ok(ink.geometry.attributes.instanceStart.count > straight.attributes.position.count * matrices.length);
  assert.deepEqual(endpoints(ink),endpoints(repeat));
  assert.deepEqual([...geometry.attributes.position.array],before);
  const pressure = ink.geometry.attributes.instanceColorStart;
  const colors = Array.from({length:pressure.count},(_,i)=>pressure.getX(i));
  assert.ok(new Set(colors.map(value=>value.toFixed(3))).size > 5, 'pen pressure should vary along the structural strokes');
  assert.ok(colors.every(value=>Number.isFinite(value)&&value>.75&&value<1.5));
  const expected = new Box3();
  for(const matrix of matrices) expected.union(geometry.boundingBox.clone().applyMatrix4(matrix));
  ink.geometry.computeBoundingBox();
  assert.ok(ink.geometry.boundingBox.min.distanceTo(expected.min)<1e-6);
  assert.ok(ink.geometry.boundingBox.max.distanceTo(expected.max)<1e-6, 'pen geometry cannot expand the original solids');
  assert.equal(ink.userData.cameraObstacle,false, 'screen-space pen quads cannot push the follow camera');
  assert.equal(ink.material.worldUnits,false, 'pen weight must remain stable across screen density and camera distance');
  assert.ok(ink.material.linewidth >= .7 && ink.material.linewidth < 1, 'secondary architectural ink is finer than foreground contours');
  assert.equal(ink.material.depthWrite,false, 'ink cannot occlude neighbouring geometry');
  assert.ok(ink.material.opacity >= .35 && ink.material.opacity < .65, 'secondary edges allow the painted surface to remain dominant');
  for(const line of [ink,repeat]) {line.geometry.dispose();line.material.dispose();}
  geometry.dispose();straight.dispose();
});
