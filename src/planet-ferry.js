import { MathUtils, Vector3 } from 'three';
import { RADIUS, normalAt } from './planet-map.js';
import { WALK_SPEED } from './character-metrics.js';

const { clamp, lerp, smoothstep } = MathUtils;
const CROSSING_SECONDS = 4.4;
const SHIP_LIFT = 0.08;
const DECK_HEIGHT = 0.84;
const DECK_FORWARD = 0.53;

function makeLeg(from, to) {
  const dot = clamp(from.dot(to), -1, 1);
  return { from, angle: Math.acos(dot), tangent: to.clone().addScaledVector(from, -dot).normalize() };
}

function sampleLeg(leg, progress, point, facing) {
  const angle = progress * leg.angle;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  point.copy(leg.from).multiplyScalar(cosine).addScaledVector(leg.tangent, sine);
  facing.copy(leg.tangent).multiplyScalar(cosine).addScaledVector(leg.from, -sine);
}

export function createFerryVoyage(from, to, origin, surfaceRadius, safeLandings = {}) {
  const departure = origin.clone();
  const fromLand = safeLandings.fromLand?.clone() ?? normalAt(from.lon, from.lat);
  const toLand = safeLandings.toLand?.clone() ?? normalAt(to.lon, to.lat);
  const waterLeg = makeLeg(normalAt(from.berthLon, from.berthLat), normalAt(to.berthLon, to.berthLat));
  const approachLeg = makeLeg(departure, fromLand);
  const approachSeconds = approachLeg.angle * RADIUS / WALK_SPEED;
  const boat = { direction: new Vector3(), heading: new Vector3(), lift: SHIP_LIFT };
  const rider = { normal: new Vector3(), heading: new Vector3(), lift: 0, speed: 0 };
  let elapsed = 0;

  function hullPoint(out, height, along) {
    return out.copy(boat.direction).multiplyScalar(surfaceRadius(boat.direction) + boat.lift + height)
      .addScaledVector(boat.heading, along);
  }

  function makeGangway(land, boarding) {
    const shore = land.clone().multiplyScalar(surfaceRadius(land));
    const right = new Vector3().crossVectors(boat.direction, boat.heading);
    const side = Math.sign(shore.dot(right)) || 1;
    const along = shore.dot(boat.heading);
    const tip = Math.sign(along) * Math.max(2.1, Math.abs(along));
    const corner = hullPoint(new Vector3(), 0.23, tip).addScaledVector(right, side * 1.12);
    const rail = hullPoint(new Vector3(), DECK_HEIGHT, DECK_FORWARD).addScaledVector(right, side * 1.12);
    const deck = hullPoint(new Vector3(), DECK_HEIGHT, DECK_FORWARD);
    const points = [shore, corner, rail, deck].map((point) => ({ radius: point.length(), direction: point.normalize() }));
    if (!boarding) points.reverse();
    let length = 0;
    const segments = points.slice(1).map((to, index) => {
      const from = points[index];
      const leg = makeLeg(from.direction, to.direction);
      const start = length;
      length += leg.angle;
      return { leg, start, end: length, floorFrom: from.radius, floorTo: to.radius };
    });
    return { segments, length };
  }

  sampleLeg(waterLeg, 0, boat.direction, boat.heading);
  const boardPath = makeGangway(fromLand, true);
  sampleLeg(waterLeg, 1, boat.direction, boat.heading);
  const exitPath = makeGangway(toLand, false);
  const boardingSeconds = Math.max(.88, boardPath.length * RADIUS / WALK_SPEED);
  const leavingSeconds = Math.max(.88, exitPath.length * RADIUS / WALK_SPEED);
  const crossingStart = approachSeconds + boardingSeconds;
  const leavingStart = crossingStart + CROSSING_SECONDS;
  const duration = leavingStart + leavingSeconds;

  function walkGangway(path, amount, seconds) {
    const distance = path.length * amount;
    const { leg, start, floorFrom, floorTo } = path.segments.find(({ end }) => distance <= end) ?? path.segments.at(-1);
    const progress = clamp((distance - start) / leg.angle, 0, 1);
    sampleLeg(leg, progress, rider.normal, rider.heading);
    rider.lift = lerp(floorFrom, floorTo, progress) - surfaceRadius(rider.normal);
    rider.speed = path.length * RADIUS / seconds;
  }

  function advance(delta, motionOff) {
    elapsed = Math.min(duration, elapsed + delta);
    const cruise = clamp((elapsed - crossingStart) / CROSSING_SECONDS, 0, 1);
    sampleLeg(waterLeg, smoothstep(cruise, 0, 1), boat.direction, boat.heading);
    const heave = Math.sin(cruise * Math.PI) * Math.sin(cruise * 21);
    boat.lift = SHIP_LIFT + (motionOff ? 0 : heave * 0.045);

    if (elapsed < approachSeconds) {
      sampleLeg(approachLeg, elapsed / approachSeconds, rider.normal, rider.heading);
      rider.lift = 0;
      rider.speed = WALK_SPEED;
    } else if (elapsed < crossingStart) {
      walkGangway(boardPath, (elapsed - approachSeconds) / boardingSeconds, boardingSeconds);
    } else if (elapsed < leavingStart) {
      const radius = hullPoint(rider.normal, DECK_HEIGHT, DECK_FORWARD).length();
      rider.normal.divideScalar(radius);
      rider.heading.copy(boat.heading).addScaledVector(rider.normal, -boat.heading.dot(rider.normal)).normalize();
      rider.lift = radius - surfaceRadius(rider.normal);
      rider.speed = 0;
    } else {
      walkGangway(exitPath, (elapsed - leavingStart) / leavingSeconds, leavingSeconds);
    }

    return elapsed / duration;
  }

  advance(0, true);
  return { boat, rider, departure, landing: toLand, advance };
}
