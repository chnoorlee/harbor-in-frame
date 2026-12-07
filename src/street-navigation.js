import { MathUtils, Vector3 } from 'three';
import { findHarbourRoute, greatCircleLeg, sampleLeg } from './harbour-navigation.js';
import { RADIUS } from './planet-map.js';

const SPACING = 0.36;
const SAMPLE_SPACING = 0.04;
const NORTH = new Vector3(0, 1, 0);
const EAST = new Vector3(1, 0, 0);
const NEIGHBOURS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

class MinHeap {
  items = [];
  push(id, score) {
    const item = { id, score };
    let index = this.items.length;
    this.items.push(item);
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this.items[parent].score <= score) break;
      this.items[index] = this.items[parent];
      index = parent;
    }
    this.items[index] = item;
  }
  pop() {
    const first = this.items[0];
    const last = this.items.pop();
    if (this.items.length) {
      let index = 0;
      while (index * 2 + 1 < this.items.length) {
        let child = index * 2 + 1;
        if (child + 1 < this.items.length && this.items[child + 1].score < this.items[child].score) child += 1;
        if (this.items[child].score >= last.score) break;
        this.items[index] = this.items[child];
        index = child;
      }
      this.items[index] = last;
    }
    return first;
  }
}

/** Surface navigation around static architecture. Inputs and results are unit vectors. */
export function createStreetNavigation(canWalk) {
  const sample = new Vector3();
  const edgeSide = new Vector3();
  const edgeClearance = new Vector3();
  const ringPoint = new Vector3();
  const anchorProbe = new Vector3();
  let cachedDestination = null;
  let cachedRoute = [];

  function walkableLeg(from, to) {
    const leg = greatCircleLeg(from, to);
    // Fine segments keep line-of-sight simplification from shaving a narrow
    // corner between two otherwise walkable grid nodes.
    const count = Math.max(1, Math.ceil(leg.angle * RADIUS / 0.035));
    edgeSide.crossVectors(leg.from, leg.direction).normalize();
    for (let i = 1; i <= count; i += 1) {
      sampleLeg(leg, leg.angle * i / count, sample);
      if (!canWalk(sample)) return false;
      const clearance = Math.min(0.045, leg.angle * RADIUS * Math.min(i, count - i) / count * 0.5) / RADIUS;
      if (clearance > 1e-8) {
        edgeClearance.copy(sample).multiplyScalar(Math.cos(clearance)).addScaledVector(edgeSide, Math.sin(clearance));
        if (!canWalk(edgeClearance)) return false;
        edgeClearance.copy(sample).multiplyScalar(Math.cos(clearance)).addScaledVector(edgeSide, -Math.sin(clearance));
        if (!canWalk(edgeClearance)) return false;
      }
    }
    return true;
  }

  function validRoute(origin, route) {
    let previous = origin;
    for (const point of route) {
      if (!walkableLeg(previous, point)) return false;
      previous = point;
    }
    return route.length > 0;
  }

  function nearestWalkable(radial, maxDistance = 2.2) {
    if (!radial || !Number.isFinite(radial.lengthSq()) || radial.lengthSq() < 1e-12) return null;
    const normal = radial.clone().normalize();
    const north = (Math.abs(normal.y) > 0.95 ? EAST : NORTH).clone();
    north.addScaledVector(normal, -north.dot(normal)).normalize();
    const east = new Vector3().crossVectors(north, normal).normalize();
    function clearAnchor(point) {
      if (!canWalk(point)) return false;
      // A mathematically free point touching a wall can be unreachable by the
      // street grid. Keep room to stand, turn and connect to its neighbours.
      const angle = 0.16 / RADIUS;
      for (let i = 0; i < 8; i += 1) {
        const bearing = i * Math.PI / 4;
        anchorProbe.copy(point).multiplyScalar(Math.cos(angle))
          .addScaledVector(north, Math.cos(bearing) * Math.sin(angle))
          .addScaledVector(east, Math.sin(bearing) * Math.sin(angle)).normalize();
        if (!canWalk(anchorProbe)) return false;
      }
      return true;
    }
    if (clearAnchor(normal)) return normal;
    if (!Number.isFinite(maxDistance) || maxDistance <= 0) return null;
    const rings = Math.ceil(maxDistance / SAMPLE_SPACING);
    for (let ring = 1; ring <= rings; ring += 1) {
      const distance = Math.min(maxDistance, ring * SAMPLE_SPACING);
      const angle = distance / RADIUS;
      const count = Math.max(8, Math.ceil(2 * Math.PI * distance / SAMPLE_SPACING));
      for (let i = 0; i < count; i += 1) {
        const bearing = i * 2 * Math.PI / count;
        ringPoint.copy(normal).multiplyScalar(Math.cos(angle))
          .addScaledVector(north, Math.cos(bearing) * Math.sin(angle))
          .addScaledVector(east, Math.sin(bearing) * Math.sin(angle));
        if (clearAnchor(ringPoint)) return ringPoint.clone();
      }
    }
    return null;
  }

  function simplify(origin, points) {
    const route = [];
    let previous = origin;
    for (let index = 0; index < points.length;) {
      let next = points.length - 1;
      while (next > index && !walkableLeg(previous, points[next])) next -= 1;
      if (!walkableLeg(previous, points[next])) return [];
      route.push(points[next]);
      previous = points[next];
      index = next + 1;
    }
    return route;
  }

  function search(origin, destination, margin) {
    // An azimuthal chart centred between endpoints keeps streets near either
    // pole and across +/-180 degrees contiguous without longitude special cases.
    const center = origin.clone().add(destination);
    if (center.lengthSq() < 1e-8) {
      center.copy(Math.abs(origin.y) > 0.95 ? EAST : NORTH)
        .addScaledVector(origin, -center.dot(origin));
    }
    center.normalize();
    const north = (Math.abs(center.y) > 0.95 ? EAST : NORTH).clone();
    north.addScaledVector(center, -north.dot(center)).normalize();
    const east = new Vector3().crossVectors(north, center).normalize();
    function project(point) {
      const cosine = MathUtils.clamp(center.dot(point), -1, 1);
      const angle = Math.acos(cosine);
      const scale = angle < 1e-9 ? RADIUS : angle * RADIUS / Math.sin(angle);
      return { x: point.dot(east) * scale, y: point.dot(north) * scale };
    }
    const start = project(origin), finish = project(destination);
    const minX = Math.floor((Math.min(start.x, finish.x) - margin) / SPACING) * SPACING;
    const minY = Math.floor((Math.min(start.y, finish.y) - margin) / SPACING) * SPACING;
    const width = Math.ceil((Math.max(start.x, finish.x) + margin - minX) / SPACING) + 1;
    const height = Math.ceil((Math.max(start.y, finish.y) + margin - minY) / SPACING) + 1;
    const size = width * height;
    if (size > 65000) return [];
    const points = new Array(size);
    const walkable = new Int8Array(size);
    const visited = new Uint8Array(size);
    const scores = new Float64Array(size).fill(Infinity);
    const parents = new Int32Array(size).fill(-1);
    const queue = new MinHeap();
    function pointAt(id) {
      if (!points[id]) {
        const x = minX + (id % width) * SPACING;
        const y = minY + Math.floor(id / width) * SPACING;
        const distance = Math.hypot(x, y);
        if (distance >= Math.PI * RADIUS * 0.98) { walkable[id] = -1; return null; }
        const angle = distance / RADIUS;
        const scale = distance > 1e-9 ? Math.sin(angle) / distance : 1 / RADIUS;
        const point = center.clone().multiplyScalar(Math.cos(angle))
          .addScaledVector(east, x * scale).addScaledVector(north, y * scale).normalize();
        points[id] = point;
        walkable[id] = canWalk(point) ? 1 : -1;
      }
      return walkable[id] === 1 ? points[id] : null;
    }
    function distance(a, b) { return Math.acos(MathUtils.clamp(a.dot(b), -1, 1)) * RADIUS; }
    const sx = Math.round((start.x - minX) / SPACING);
    const sy = Math.round((start.y - minY) / SPACING);
    // Connect exact endpoints to several grid cells: rounding to a cell on the
    // other side of a narrow doorway must not make an otherwise valid route fail.
    for (let dy = -2; dy <= 2; dy += 1) for (let dx = -2; dx <= 2; dx += 1) {
      const x = sx + dx, y = sy + dy;
      if (x < 0 || x >= width || y < 0 || y >= height) continue;
      const id = y * width + x;
      const point = pointAt(id);
      if (!point || !walkableLeg(origin, point)) continue;
      scores[id] = distance(origin, point);
      queue.push(id, scores[id] + distance(point, destination));
    }
    let expanded = 0;
    while (queue.items.length && expanded < 24000) {
      const { id } = queue.pop();
      if (visited[id]) continue;
      visited[id] = 1;
      expanded += 1;
      const point = points[id];
      const remaining = distance(point, destination);
      if (remaining < SPACING * 2.5 && walkableLeg(point, destination)) {
        const chain = [destination.clone()];
        for (let cursor = id; cursor !== -1; cursor = parents[cursor]) chain.push(points[cursor]);
        chain.reverse();
        return simplify(origin, chain);
      }
      const cx = id % width, cy = Math.floor(id / width);
      for (const [dx, dy] of NEIGHBOURS) {
        const x = cx + dx, y = cy + dy;
        if (x < 0 || x >= width || y < 0 || y >= height) continue;
        const neighbour = y * width + x;
        if (visited[neighbour]) continue;
        const next = pointAt(neighbour);
        if (!next) continue;
        const score = scores[id] + distance(point, next);
        if (score >= scores[neighbour] || !walkableLeg(point, next)) continue;
        scores[neighbour] = score;
        parents[neighbour] = id;
        queue.push(neighbour, score + distance(next, destination));
      }
    }
    return [];
  }

  function findRoute(origin, destination) {
    if (!canWalk(origin) || !canWalk(destination)) return [];
    if (origin.distanceToSquared(destination) < 1e-12) return [destination.clone()];
    if (cachedDestination?.distanceToSquared(destination) < 1e-10) {
      // The world is static. Reuse the suffix while the courier advances, but
      // validate the new connecting segment before taking a shortcut.
      for (let index = cachedRoute.length - 1; index >= 0; index -= 1) {
        if (walkableLeg(origin, cachedRoute[index])) return cachedRoute.slice(index).map(point => point.clone());
      }
    }
    const coastal = findHarbourRoute(origin, destination, canWalk);
    let route = validRoute(origin, coastal) ? coastal : [];
    if (!route.length) {
      for (const margin of [3.2, 6.4, 9.6]) {
        route = search(origin, destination, margin);
        if (route.length) break;
      }
    }
    if (!route.length) return [];
    cachedDestination = destination.clone();
    cachedRoute = route.map(point => point.clone());
    return route;
  }

  return { nearestWalkable, findRoute };
}
