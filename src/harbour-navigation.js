import { MathUtils, Vector3 } from 'three';
import { harbourShoreAt } from './harbour-sites.js';
import { normalAt, RADIUS } from './planet-map.js';

const CLEARANCE_DEGREES = 3.2;
const STEERING_MARGIN_DEGREES = 1.9;
const CORRIDOR_STEP_DEGREES = 4;
const WALK_SAMPLE_SPACING = 0.12;

export function greatCircleLeg(from, to) {
  const cosine = MathUtils.clamp(from.dot(to), -1, 1);
  const angle = Math.acos(cosine);
  const direction = to.clone().addScaledVector(from, -cosine);
  if (direction.lengthSq() < 1e-12) {
    direction.set(0, 1, 0);
    if (Math.abs(from.y) > 0.95) direction.set(1, 0, 0);
    direction.addScaledVector(from, -direction.dot(from));
  }
  return { from, angle, direction: direction.normalize() };
}

export function sampleLeg(leg, angle, position, facing) {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  position.copy(leg.from).multiplyScalar(cosine).addScaledVector(leg.direction, sine);
  facing?.copy(leg.direction).multiplyScalar(cosine).addScaledVector(leg.from, -sine);
}

export function findHarbourRoute(origin, destination, canWalk) {
  const sample = new Vector3();
  const sameBank = origin.y * destination.y > 0;
  const southBank = destination.y < 0;
  const longitudeOf = (point) => MathUtils.radToDeg(Math.atan2(point.x, point.z));

  function shoreClearance(point) {
    const longitude = longitudeOf(point);
    if (Math.abs(longitude) > 76) return Infinity;
    const latitude = MathUtils.radToDeg(Math.asin(MathUtils.clamp(point.y, -1, 1)));
    const shore = harbourShoreAt(longitude);
    return southBank ? shore.south - latitude : latitude - shore.north;
  }

  function walkableLeg(from, to) {
    const leg = greatCircleLeg(from, to);
    const samples = Math.max(1, Math.ceil(leg.angle * RADIUS / WALK_SAMPLE_SPACING));
    const startMargin = sameBank ? shoreClearance(from) : Infinity;
    const endMargin = sameBank ? shoreClearance(to) : Infinity;
    const stepDegrees = MathUtils.radToDeg(leg.angle) / samples;
    for (let index = 1; index <= samples; index += 1) {
      sampleLeg(leg, leg.angle * index / samples, sample);
      if (!canWalk(sample)) return false;
      // Leave room for eight-way movement, tapering the margin into waterfront stops.
      const margin = Math.min(
        STEERING_MARGIN_DEGREES,
        startMargin + stepDegrees * index * 0.55,
        endMargin + stepDegrees * (samples - index) * 0.55,
      );
      if (sameBank && shoreClearance(sample) + 0.015 < margin) return false;
    }
    return true;
  }
  if (walkableLeg(origin, destination)) return [destination];
  if (!sameBank) return [destination];

  const fromLongitude = longitudeOf(origin);
  const toLongitude = longitudeOf(destination);
  const deltaLongitude = MathUtils.euclideanModulo(toLongitude - fromLongitude + 180, 360) - 180;
  const samples = Math.max(1, Math.ceil(Math.abs(deltaLongitude) / CORRIDOR_STEP_DEGREES));
  const corridor = [origin];
  for (let index = 0; index <= samples; index += 1) {
    const longitude = fromLongitude + deltaLongitude * index / samples;
    const shore = harbourShoreAt(longitude);
    const latitude = southBank ? shore.south - CLEARANCE_DEGREES : shore.north + CLEARANCE_DEGREES;
    corridor.push(normalAt(longitude, latitude));
  }
  corridor.push(destination);

  // Keep only corners that a walker cannot safely cut across.
  const route = [];
  for (let anchor = 0; anchor < corridor.length - 1;) {
    let next = corridor.length - 1;
    while (next > anchor && !walkableLeg(corridor[anchor], corridor[next])) next -= 1;
    if (next === anchor) return [destination];
    route.push(corridor[next]);
    anchor = next;
  }
  return route;
}
