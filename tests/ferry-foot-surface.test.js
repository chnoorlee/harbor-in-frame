import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3, Matrix4 } from 'three';
import { createFerryVoyage } from '../src/planet-ferry.js';
import { createFerryFootSurface } from '../src/ferry-foot-surface.js';
import { createFootSupport } from '../src/foot-support.js';
import { createWalkCycle } from '../src/character-motion.js';
import { FERRY_DOCKS } from '../src/harbour-sites.js';
import { normalAt } from '../src/planet-map.js';
import { surfaceRadius } from '../src/planet-world.js';

test('actual ferry boarding keeps its walk phase and falls back to ground queries; cruise holds deck-local anchors through heave', () => {
  const [from, to] = FERRY_DOCKS;
  const voyage = createFerryVoyage(from, to, normalAt(from.lon - .6, from.lat), surfaceRadius);
  let groundQueries = 0;
  const deck = createFerryFootSurface({surfaceRadius, queryGround: () => { groundQueries++; return null; }});
  const support = createFootSupport({resolveSupport: deck.resolve});
  const cycle = createWalkCycle();
  const locals = [new Vector3(-.045, .8405, .53), new Vector3(.045, .8405, .53)];
  const inverse = new Matrix4();
  let boardingFrames = 0, cruiseFrames = 0, savedPhase = null, firstAnchors = null;
  let progress = 0;
  for (let frame = 0; frame < 1200 && progress < 1; frame++) {
    progress = voyage.advance(1 / 60, false);
    deck.update(voyage);
    const before = cycle.phase;
    cycle.advance(voyage.rider.speed, 1 / 60, {grounded: true});
    if (!deck.active) {
      deck.query(voyage.rider.normal.clone().multiplyScalar(surfaceRadius(voyage.rider.normal) + voyage.rider.lift));
      assert.notEqual(cycle.phase, before, 'boarding and disembarking remain walking');
      boardingFrames++;
      continue;
    }
    cruiseFrames++;
    if (savedPhase === null) savedPhase = cycle.phase;
    assert.equal(cycle.phase, savedPhase, 'vessel movement does not advance walking feet');
    const feet = locals.map(point => point.clone().applyMatrix4(deck.matrixWorld));
    support.update({feet, normal:voyage.rider.normal, heading:voyage.rider.heading, delta:1 / 60,
      speed:0, grounded:true, querySurface:deck.query});
    inverse.copy(deck.matrixWorld).invert();
    const anchorLocals = support.result.feet.map(foot => foot.anchor.clone().applyMatrix4(inverse));
    if (!firstAnchors) firstAnchors = anchorLocals;
    anchorLocals.forEach((point, index) => assert.ok(point.distanceTo(firstAnchors[index]) < 1e-8));
    assert.ok(support.result.feet.every(foot => foot.supportId === 'passenger-ferry-deck'));
  }
  assert.ok(boardingFrames > 30 && cruiseFrames > 200 && groundQueries > 30);
  assert.equal(progress, 1);
  deck.update(null);
  assert.equal(deck.resolve('passenger-ferry-deck'), null);
  for(let i=0;i<30;i++) support.update({feet:support.result.feet.map(foot=>foot.target.clone()),normal:voyage.rider.normal,
    heading:voyage.rider.heading,delta:1/60,querySurface:deck.query});
  assert.ok(support.result.feet.every(foot=>!foot.hasAnchor));
});
