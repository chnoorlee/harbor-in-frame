import test from 'node:test';
import assert from 'node:assert/strict';
import { createFerryVoyage } from '../src/planet-ferry.js';
import { FERRY_DOCKS } from '../src/harbour-sites.js';
import { RADIUS, normalAt } from '../src/planet-map.js';
import { canWalk, surfaceRadius } from '../src/planet-world.js';

for (const from of FERRY_DOCKS) {
  const to = FERRY_DOCKS.find((dock) => dock !== from);
  for (const reducedMotion of [false, true]) {
    test(`${from.id} to ${to.id}: continuous boarding, crossing and landing${reducedMotion ? ' with reduced motion' : ''}`, () => {
      // Test exact-dock departure (a zero-length approach) as well as nearby boarding.
      for (const offset of [0, -1.5, 1.5]) {
        const origin = normalAt(from.lon + offset, from.lat);
        const voyage = createFerryVoyage(from, to, origin, surfaceRadius);
        let previousProgress = -1;
        let previousPosition = null;
        let progress = 0;
        for (let frame = 0; frame < 1200 && progress < 1; frame++) {
          progress = voyage.advance(1 / 60, reducedMotion);
          assert.ok(Number.isFinite(progress) && progress >= previousProgress && progress <= 1);
          assert.ok(Math.abs(voyage.rider.normal.length() - 1) < 1e-8);
          assert.ok(Math.abs(voyage.boat.direction.length() - 1) < 1e-8);
          assert.ok(Number.isFinite(voyage.rider.lift) && Number.isFinite(voyage.rider.speed));
          const worldPosition = voyage.rider.normal.clone().multiplyScalar(surfaceRadius(voyage.rider.normal) + voyage.rider.lift);
          if (previousPosition) assert.ok(worldPosition.distanceTo(previousPosition) < 0.65, 'rider must not jump between deck and shore');
          previousPosition = worldPosition;
          previousProgress = progress;
        }
        assert.equal(progress, 1, 'ferry must complete without hanging');
        assert.ok(voyage.landing.distanceTo(normalAt(to.lon, to.lat)) < 1e-10);
        assert.ok(voyage.rider.normal.distanceTo(voyage.landing) * RADIUS < 1e-6);
        assert.ok(Math.abs(voyage.rider.lift) < 1e-6, 'arrival must be at ground height');
        assert.ok(canWalk(voyage.landing), 'passenger must land on walkable ground');
        assert.ok(voyage.departure.distanceTo(origin) < 1e-10, 'save-safe departure must remain unchanged');
        assert.equal(voyage.advance(1, reducedMotion), 1, 'completed voyage must remain completed');
      }
    });
  }
}
