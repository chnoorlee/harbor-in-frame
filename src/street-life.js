import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three';
import { normalAt } from './planet-map.js';
import { createStreetNavigation } from './street-navigation.js';
import { greatCircleLeg, sampleLeg } from './harbour-navigation.js';
import { createWalkCycle } from './character-motion.js';
import { createFootSupport } from './foot-support.js';

const clamp = MathUtils.clamp;
const FAMILIES = [
  { id: 'pier-waiting', activity: '等船、看船、離開候船處', points: [
    { name: '碼頭入口', at: [-4, -19.5] }, { name: '候船點', at: [.5, -20] }, { name: '碼頭外側', at: [5, -20] },
  ] },
  { id: 'promenade', activity: '沿海散步、欄杆旁停留、折返', points: [
    { name: '海邊步道', at: [-14, -19] }, { name: '望海欄杆', at: [-9, -18.5] }, { name: '步道出口', at: [-4.5, -21.5] },
  ] },
  { id: 'tram-market', activity: '店門、街邊攤位、返回街角', points: [
    { name: '電車街店門', at: [14, -26.5] }, { name: '街邊停留處', at: [19, -26] }, { name: '候車亭外側', at: [24, -27.5] },
  ] },
];
const COLOURS = [
  { coat: 0xa57453, pants: 0x4d625c, hat: 0x756349, skin: 0xc99170 },
  { coat: 0x6b8691, pants: 0x454d53, hat: 0xddd0a7, skin: 0xddaa83 },
  { coat: 0x98716b, pants: 0x585c48, hat: 0x9a8059, skin: 0xb7805e },
  { coat: 0x899166, pants: 0x485b64, hat: 0x5e6d64, skin: 0xd6a27a },
  { coat: 0xc2a36b, pants: 0x686268, hat: 0x8d6e5c, skin: 0xbd8c6d },
  { coat: 0x687d73, pants: 0x5b5051, hat: 0xc4ad7a, skin: 0xe1b291 },
];
const separation = (a, b, radius) => Math.acos(clamp(a.dot(b), -1, 1)) * radius;

/** The resident waiting longest for an arrival has priority; ids break ties. */
export function pedestrianClearance({ id, normal, heading, peers = [], playerNormal, radius = 18, lastArrivalAt = 0 }) {
  const right = new Vector3().crossVectors(normal, heading).normalize();
  const delta = new Vector3();
  let speedScale = 1, side = 0, reason = null;
  if (playerNormal?.isVector3) {
    const distance = separation(normal, playerNormal, radius);
    delta.copy(playerNormal).addScaledVector(normal, -playerNormal.dot(normal));
    if (distance < .85 && (delta.dot(heading) >= -.005 || distance < .28)) {
      speedScale = Math.min(speedScale, clamp((distance - .28) / .52, 0, 1));
      side = delta.dot(right) >= 0 ? -1 : 1;
      reason = 'player';
    }
  }
  for (const peer of peers) {
    if (peer.id === id || !peer.normal?.isVector3 || peer.enabled === false) continue;
    const distance = separation(normal, peer.normal, radius);
    if (distance > .72) continue;
    delta.copy(peer.normal).addScaledVector(normal, -peer.normal.dot(normal));
    if (delta.dot(heading) < -.003 && distance > .23) continue;
    const peerArrival = peer.lastArrivalAt ?? 0;
    const yields = lastArrivalAt > peerArrival || (lastArrivalAt === peerArrival && id > peer.id);
    const scale = yields ? clamp((distance - .31) / .4, 0, .75) : clamp((distance - .22) / .27, 0, 1);
    if (scale < speedScale) {
      speedScale = scale;
      side = yields ? 1 : 0;
      reason = yields ? 'neighbour-priority' : 'personal-space';
    }
  }
  return { speedScale, side, reason };
}

/** Six independently animated residents of the street, separate from quest NPCs.
 * District graphs are built once, with exact obstacle-tested edges. Only one
 * queued graph search may execute each 250ms decision tick. The runtime never
 * asks the player's local-grid A* to rebuild a search for every resident.
 */
export function createStreetLife({ scene, makeCharacter, groundRadius, querySurface, canWalk,
  protectedZones = [], radius = 18 } = {}) {
  if (!scene || typeof makeCharacter !== 'function' || typeof canWalk !== 'function') throw new TypeError('Street life needs scene, character factory and walkability');
  const staticCells = new Map(), routeCache = new Map(), queue = [];
  const matrix = new Matrix4(), rotation = new Quaternion(), transfer = new Quaternion();
  const right = new Vector3(), tangent = new Vector3(), next = new Vector3(), cameraNormal = new Vector3();
  const probe = new Vector3(), sideProbe = new Vector3(), away = new Vector3();
  const escapeDirection = new Vector3(), escapePoint = new Vector3(), bestEscape = new Vector3();
  let time = 0, decisionTime = .25, searchCount = 0, avoidanceSearchCount = 0, totalSearchMilliseconds = 0, maximumSearchMilliseconds = 0;
  let maxSearchesPerTick = 0, tickSearches = 0;
  let graphBuildMilliseconds = 0, maximumExpandedNodes = 0;
  const clearProtected = normal => protectedZones.every(zone => !zone.normal?.isVector3
    || separation(normal, zone.normal, radius) >= (zone.radius ?? .48));
  const uncachedWalk = normal => clearProtected(normal) && canWalk(normal);
  function cachedWalk(normal) {
    if (!clearProtected(normal)) return false;
    const key = `${Math.round(normal.x * 50000)},${Math.round(normal.y * 50000)},${Math.round(normal.z * 50000)}`;
    if (!staticCells.has(key)) staticCells.set(key, Boolean(canWalk(normal)));
    return staticCells.get(key);
  }
  const navigation = createStreetNavigation(cachedWalk);
  const graphStarted = performance.now();
  const families = FAMILIES.map(family => ({ ...family, points: family.points.map((point, index) => ({
    id: `${family.id}:${index}`, name: point.name,
    normal: navigation.nearestWalkable(normalAt(...point.at), 2.2),
  })).filter(point => point.normal) })).filter(family => family.points.length >= 2);
  for (const family of families) family.graph = buildDistrictGraph(family.points);
  graphBuildMilliseconds = performance.now() - graphStarted;
  const people = [];
  for (let id = 0; id < 6 && families.length; id++) {
    const family = families[Math.floor(id / 2) % families.length];
    const node = id % 2;
    const actor = makeCharacter({ ...COLOURS[id], variant: `pedestrian-${id}`, accessory: null, scale: [.32, .35, .31, .34, .33, .36][id] });
    actor.root.name = `street-neighbour-${id}`;
    actor.root.userData.cameraObstacle = false;
    actor.root.userData.pedestrianId = id;
    scene.add(actor.root);
    const dimensions = actor.dimensions ?? {};
    const scale = dimensions.scale ?? [.32, .35, .31, .34, .33, .36][id];
    const gait = dimensions.gait ?? { thigh: dimensions.thigh ?? .393, shin: dimensions.shin ?? .398 };
    const person = { id, actor, family, node, destination: node, direction: id % 2 ? -1 : 1,
      normal: family.points[node].normal.clone(), heading: new Vector3(), enabled: true,
      route: [], routeIndex: 0, state: 'waiting', wait: 1.3 + id * .7, waited: 0,
      waitReason: null, recoveryUntil: 0, recoveries: 0, distanceTravelled: 0, maxFrameTravel: 0,
      arrivals: 0, lastArrivalAt: 0, destinationsVisited: new Set([node]), cornerBest: Infinity, stalledFor: 0,
      speed: .33 + id % 3 * .055, actualSpeed: 0, poseTime: 1,
      cycle: createWalkCycle({ scale, walkSpeed: 4.2 * scale, runSpeed: 6.1 * scale, gait, phase: id * 1.37 }),
      support: createFootSupport({ legReach: ((gait.thigh ?? .393) + (gait.shin ?? .398)) * scale,
        maxPelvisDrop:.035*scale,maxPelvisRise:.035*scale }),
    };
    person.heading.copy(greatCircleLeg(person.normal, family.points[(node + 1) % family.points.length].normal).direction);
    people.push(person);
    place(person);
    actor.pose(0, 0, 0, { phase: person.cycle.phase, strength: 0, run: 0 });
  }

  function walkableLeg(from, to) {
    const leg = greatCircleLeg(from, to);
    const samples = Math.max(1, Math.ceil(leg.angle * radius / .035));
    for (let i = 1; i <= samples; i++) {
      sampleLeg(leg, leg.angle * i / samples, probe);
      if (!uncachedWalk(probe)) return false;
    }
    return true;
  }

  function buildDistrictGraph(points) {
    const center = points.reduce((sum, point) => sum.add(point.normal), new Vector3()).normalize();
    const north = new Vector3(0, 1, 0).addScaledVector(center, -center.y).normalize();
    const east = new Vector3().crossVectors(north, center).normalize();
    const projected = points.map(({ normal }) => {
      const angle = Math.acos(clamp(center.dot(normal), -1, 1));
      const scale = angle < 1e-9 ? radius : angle * radius / Math.sin(angle);
      return { x: normal.dot(east) * scale, y: normal.dot(north) * scale };
    });
    const spacing = .32, margin = 1.15;
    const minX = Math.floor((Math.min(...projected.map(point => point.x)) - margin) / spacing) * spacing;
    const minY = Math.floor((Math.min(...projected.map(point => point.y)) - margin) / spacing) * spacing;
    const width = Math.ceil((Math.max(...projected.map(point => point.x)) + margin - minX) / spacing) + 1;
    const height = Math.ceil((Math.max(...projected.map(point => point.y)) + margin - minY) / spacing) + 1;
    // This is a deliberately small life district, not an unbounded world grid.
    if (width * height > 1600) throw new RangeError('Pedestrian district exceeds its static graph budget');
    const nodes = points.map(point => ({ normal: point.normal, edges: [] }));
    const grid = new Int32Array(width * height).fill(-1);
    for (let row = 0; row < height; row++) for (let column = 0; column < width; column++) {
      const x = minX + column * spacing, y = minY + row * spacing;
      const distance = Math.hypot(x, y), angle = distance / radius;
      const factor = distance > 1e-9 ? Math.sin(angle) / distance : 1 / radius;
      const normal = center.clone().multiplyScalar(Math.cos(angle)).addScaledVector(east, x * factor).addScaledVector(north, y * factor).normalize();
      if (!cachedWalk(normal)) continue;
      grid[row * width + column] = nodes.length;
      nodes.push({ normal, edges: [] });
    }
    const connect = (a, b) => {
      if (a < 0 || b < 0 || !walkableLeg(nodes[a].normal, nodes[b].normal)) return;
      const cost = separation(nodes[a].normal, nodes[b].normal, radius);
      nodes[a].edges.push({ to: b, cost }); nodes[b].edges.push({ to: a, cost });
    };
    for (let row = 0; row < height; row++) for (let column = 0; column < width; column++) {
      const a = grid[row * width + column];
      if (a < 0) continue;
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) {
        const x = column + dx, y = row + dy;
        if (x >= 0 && y >= 0 && x < width && y < height) connect(a, grid[y * width + x]);
      }
    }
    for (let endpoint = 0; endpoint < points.length; endpoint++) {
      nodes.map((node, index) => ({ index, distance: separation(node.normal, points[endpoint].normal, radius) }))
        .filter(item => item.index !== endpoint && item.distance < .85)
        .sort((a, b) => a.distance - b.distance).slice(0, 10)
        .forEach(item => connect(endpoint, item.index));
    }
    return { nodes, endpointIds: new Map(points.map((point, index) => [point.id, index])),
      edges: nodes.reduce((sum, node) => sum + node.edges.length, 0) / 2 };
  }

  function clearPeerLeg(from, to, peers) {
    if (!peers?.length) return true;
    const leg = greatCircleLeg(from, to);
    return peers.every(peer => {
      const startDistance = separation(from, peer.normal, radius);
      const closestAngle = clamp(Math.atan2(peer.normal.dot(leg.direction), peer.normal.dot(from)), 0, leg.angle);
      const nearest = Math.cos(closestAngle) * peer.normal.dot(from) + Math.sin(closestAngle) * peer.normal.dot(leg.direction);
      const minimumDistance = Math.acos(clamp(nearest, -1, 1)) * radius;
      // Let an already-close walker depart a shared corner, never approach it.
      return minimumDistance >= .38 || (startDistance < .38 && closestAngle < 1e-8
        && separation(to, peer.normal, radius) > startDistance + .001);
    });
  }

  function graphRoute(family, from, destination, peers = []) {
    const { nodes, endpointIds } = family.graph;
    const goal = endpointIds.get(destination.id);
    const scores = new Float64Array(nodes.length).fill(Infinity), parents = new Int32Array(nodes.length).fill(-1);
    const visited = new Uint8Array(nodes.length);
    let startNodes = 0;
    const nearest = nodes.map((node, index) => ({ index, distance: separation(node.normal, from, radius) }))
      .filter(item => item.distance < 1.15).sort((a, b) => a.distance - b.distance).slice(0, 20);
    for (const item of nearest) if (walkableLeg(from, nodes[item.index].normal) && clearPeerLeg(from, nodes[item.index].normal, peers)) {
      scores[item.index] = item.distance; startNodes++;
    }
    if (!startNodes) return [];
    let expanded = 0;
    while (expanded < nodes.length) {
      let current = -1, best = Infinity;
      for (let i = 0; i < nodes.length; i++) if (!visited[i] && scores[i] < best) { current = i; best = scores[i]; }
      if (current < 0) break;
      visited[current] = 1; expanded++;
      if (current === goal) {
        const path = [];
        for (let id = goal; id !== -1; id = parents[id]) path.push(nodes[id].normal);
        maximumExpandedNodes = Math.max(maximumExpandedNodes, expanded);
        return path.reverse();
      }
      for (const edge of nodes[current].edges) if (!visited[edge.to] && scores[current] + edge.cost < scores[edge.to]
        && clearPeerLeg(nodes[current].normal, nodes[edge.to].normal, peers)) {
        scores[edge.to] = scores[current] + edge.cost; parents[edge.to] = current;
      }
    }
    maximumExpandedNodes = Math.max(maximumExpandedNodes, expanded);
    return [];
  }

  function place(person) {
    person.heading.addScaledVector(person.normal, -person.heading.dot(person.normal)).normalize();
    right.crossVectors(person.normal, person.heading).normalize();
    matrix.makeBasis(right, person.normal, person.heading);
    person.actor.root.quaternion.setFromRotationMatrix(matrix);
    person.actor.root.position.copy(person.normal).multiplyScalar(typeof groundRadius === 'function' ? groundRadius(person.normal) : groundRadius ?? radius);
  }

  function installRoute(person, path) {
    if (!path.length || !walkableLeg(person.normal, path[0])) return false;
    person.route = path; person.routeIndex = 0; person.state = 'walking'; person.waitReason = null;
    person.cornerBest = Infinity; person.stalledFor = 0;
    return true;
  }

  function requestRoute(person, avoidPeers = false) {
    if (!avoidPeers) person.destination = (person.node + person.direction + person.family.points.length) % person.family.points.length;
    const source = person.family.points[person.node], destination = person.family.points[person.destination];
    const nearSource = separation(person.normal, source.normal, radius) < .12;
    const originKey = nearSource ? source.id : person.normal.toArray().map(value => value.toFixed(4)).join(',');
    const key = `${originKey}>${destination.id}`;
    if (!avoidPeers && routeCache.has(key) && installRoute(person, routeCache.get(key))) return;
    // A yielding walker may stand off its original start. Reconnect to a clear
    // cached suffix instead of scheduling another whole district search.
    for (const [cachedKey, path] of routeCache) {
      if (avoidPeers) break;
      if (!cachedKey.endsWith(`>${destination.id}`)) continue;
      for (let index = path.length - 1; index >= 0; index--) {
        if (separation(person.normal, path[index], radius) < .85 && installRoute(person, path.slice(index))) return;
      }
    }
    if (!queue.some(request => request.person === person)) queue.push({ person, key, from: person.normal.clone(), destination, avoidPeers });
    person.state = 'planning';
  }

  function processQueue() {
    tickSearches = 0;
    const request = queue.shift();
    if (!request) return;
    const { person, key, from, destination, avoidPeers } = request;
    if (!person.enabled || person.state !== 'planning') {
      if (person.state === 'planning') { person.state = 'waiting'; person.wait = .5; }
      return;
    }
    const started = performance.now();
    const peers = avoidPeers ? people.filter(peer => peer !== person && peer.enabled
      && separation(from, peer.normal, radius) < 2).map(peer => ({ normal: peer.normal.clone() })) : [];
    const path = graphRoute(person.family, from, destination, peers);
    const elapsed = performance.now() - started;
    searchCount++; tickSearches++;
    if (avoidPeers) avoidanceSearchCount++;
    totalSearchMilliseconds += elapsed;
    maximumSearchMilliseconds = Math.max(maximumSearchMilliseconds, elapsed);
    maxSearchesPerTick = Math.max(maxSearchesPerTick, tickSearches);
    if (path.length && installRoute(person, path)) {
      if (!avoidPeers) {
        if (routeCache.size >= 48) routeCache.delete(routeCache.keys().next().value);
        routeCache.set(key, path);
      }
    } else {
      person.direction *= -1;
      person.state = 'waiting'; person.wait = 2 + person.id * .17; person.waitReason = 'route-unavailable';
    }
  }

  function clearPeople(person, candidate, playerNormal) {
    const separates = (other, clearance) => {
      const before = separation(person.normal, other, radius), after = separation(candidate, other, radius);
      return after >= clearance || (before < clearance && after > before + 1e-7);
    };
    if (playerNormal?.isVector3 && !separates(playerNormal, .21)) return false;
    return people.every(peer => peer === person || !peer.enabled || separates(peer.normal, .19));
  }

  function move(person, dt, playerNormal) {
    const origin = person.normal.clone();
    const previouslyWaited = person.waited;
    person.actualSpeed = 0;
    if (person.state !== 'walking' && person.state !== 'yielding') return;
    let target = person.route[person.routeIndex];
    if (!target) { arrive(person); return; }
    let leg = greatCircleLeg(person.normal, target);
    // Reaching a corner is positional progress, not an exact point constraint.
    // Separation steering can balance a few centimetres away from the waypoint;
    // requiring 18mm then keeps two neighbours circling the same corner forever.
    // Never skip a bend unless the segment to its successor is also clear.
    const following = person.route[person.routeIndex + 1];
    if (leg.angle * radius < .10 && (!following || walkableLeg(person.normal, following))) {
      person.routeIndex++;
      person.cornerBest = Infinity; person.stalledFor = 0;
      if (person.routeIndex >= person.route.length) arrive(person);
      return;
    }
    const cornerDistance = leg.angle * radius;
    // Accumulated travel includes sideways shuffling. Only net progress toward
    // the current corner resets this watchdog, for either right-of-way role.
    if (cornerDistance < person.cornerBest - .025) {
      person.cornerBest = cornerDistance; person.stalledFor = 0;
    } else person.stalledFor += dt;
    let clearance = pedestrianClearance({ id: person.id, normal: person.normal, heading: leg.direction,
      peers: people, playerNormal, radius, lastArrivalAt: person.lastArrivalAt });
    person.waitReason = clearance.reason;
    const yielding = clearance.speedScale < .18;
    person.state = yielding ? 'yielding' : 'walking';
    person.waited = yielding ? person.waited + dt : Math.max(0, person.waited - dt * 2);
    // Route around a temporarily occupied corner using the prebuilt graph.
    // The old timed reversal ended mid-retreat and sent both actors straight
    // back into the same conflict. Neither priority role may shuffle forever.
    if ((person.waited > 1.7 || person.stalledFor > 2.5) && time >= person.recoveryUntil) {
      person.recoveryUntil = time + 3; person.recoveries++; person.waited = 0;
      requestRoute(person, true);
      return;
    }
    const travel = person.speed * clearance.speedScale * dt;
    tangent.copy(leg.direction).multiplyScalar(clearance.speedScale);
    right.crossVectors(person.normal, leg.direction).normalize();
    if (clearance.side && clearance.speedScale < .6) tangent.addScaledVector(right, clearance.side * .48);
    // Resolve actual personal-space overlap only. A long-range repulsion term
    // can exactly cancel forward motion before a corner, leaving the priority
    // walker shuffling forever while its neighbour repeatedly retreats.
    for (const peer of people) {
      if (peer === person || !peer.enabled) continue;
      const distance = separation(person.normal, peer.normal, radius);
      if (distance >= .22 || distance < 1e-8) continue;
      away.copy(person.normal).sub(peer.normal).addScaledVector(person.normal, peer.normal.dot(person.normal) - 1).normalize();
      tangent.addScaledVector(away, (1 - distance / .22) * 1.5);
    }
    if (tangent.lengthSq() > 1e-10) {
      const length = Math.min(person.speed * dt * tangent.length(), Math.max(travel, person.speed * dt * .48));
      tangent.normalize();
      const angle = Math.min(length / radius, !clearance.side ? leg.angle : Infinity);
      next.copy(person.normal).multiplyScalar(Math.cos(angle)).addScaledVector(tangent, Math.sin(angle)).normalize();
      if (clearPeople(person, next, playerNormal) && walkableLeg(person.normal, next)) {
        transfer.setFromUnitVectors(person.normal, next);
        person.heading.applyQuaternion(transfer).normalize();
        person.normal.copy(next);
      } else if (clearance.side) {
        // Test the opposite shoulder if the preferred side meets a facade.
        const sideAngle = person.speed * dt * .36 / radius;
        sideProbe.copy(person.normal).multiplyScalar(Math.cos(sideAngle)).addScaledVector(right, -clearance.side * Math.sin(sideAngle)).normalize();
        if (clearPeople(person, sideProbe, playerNormal) && walkableLeg(person.normal, sideProbe)) person.normal.copy(sideProbe);
      }
      if (person.normal.distanceToSquared(origin) < 1e-14 && clearance.reason) {
        let best = -Infinity;
        const stepAngle = person.speed * dt * .44 / radius;
        for (const bearing of [Math.PI / 2, -Math.PI / 2, Math.PI, Math.PI / 4, -Math.PI / 4, Math.PI * .75, -Math.PI * .75]) {
          escapeDirection.copy(leg.direction).applyAxisAngle(person.normal, bearing);
          escapePoint.copy(person.normal).multiplyScalar(Math.cos(stepAngle)).addScaledVector(escapeDirection, Math.sin(stepAngle)).normalize();
          if (!clearPeople(person, escapePoint, playerNormal) || !walkableLeg(person.normal, escapePoint)) continue;
          let room = 1;
          for (const peer of people) if (peer !== person && peer.enabled) room = Math.min(room, separation(escapePoint, peer.normal, radius));
          if (playerNormal?.isVector3) room = Math.min(room, separation(escapePoint, playerNormal, radius));
          const score = room * 4 - separation(escapePoint, target, radius);
          if (score > best) { best = score; bestEscape.copy(escapePoint); }
        }
        if (best > -Infinity) person.normal.copy(bestEscape);
      }
    }
    const travelled = separation(origin, person.normal, radius);
    person.actualSpeed = dt > 0 ? travelled / dt : 0;
    person.distanceTravelled += travelled;
    person.maxFrameTravel = Math.max(person.maxFrameTravel, travelled);
    if (!yielding && travelled < .00001) person.waited = previouslyWaited + dt;
    const facing = leg.direction;
    person.heading.lerp(facing, 1 - Math.exp(-7 * dt)).addScaledVector(person.normal, -person.heading.dot(person.normal)).normalize();
    if (person.waited > 5 || person.stalledFor > 5) {
      person.direction *= -1; person.state = 'waiting'; person.wait = .4; person.waited = 0; person.recoveries++;
      person.stalledFor = 0; person.cornerBest = Infinity;
    }
  }

  function arrive(person) {
    if (person.destination !== person.node) {
      person.arrivals++; person.lastArrivalAt = time; person.destinationsVisited.add(person.destination);
    }
    person.node = person.destination;
    person.state = 'waiting';
    person.wait = 2.5 + person.id * .42 + (person.node === 1 ? 2.4 : 0);
    person.route = []; person.routeIndex = 0; person.waitReason = null; person.waited = 0;
    person.stalledFor = 0; person.cornerBest = Infinity;
  }

  function update(delta, { playerNormal = null, camera = null, active = true, motion = true, count = 6, portrait = false } = {}) {
    const dt = Number.isFinite(delta) ? clamp(delta, 0, .25) : 0;
    const enabledCount = clamp(Math.floor(Number.isFinite(count) ? count : 6), 0, 6);
    if (active) { time += dt; decisionTime += dt; }
    const decision = active && decisionTime >= .25;
    if (decision) decisionTime %= .25;
    for (const person of people) {
      person.enabled = person.id < enabledCount;
      if (!person.enabled) { person.actor.root.visible = false; continue; }
      if (active && person.state === 'waiting') {
        person.wait = Math.max(0, person.wait - dt);
        if (decision && person.wait === 0) requestRoute(person);
      }
    }
    if (decision) processQueue();
    if (camera?.position) cameraNormal.copy(camera.position).normalize();
    for (const person of people) {
      if (!person.enabled) continue;
      if (active) move(person, dt, playerNormal); else person.actualSpeed = 0;
      place(person);
      // A wardrobe/solo portrait needs a clear view of the courier. Keep each
      // pedestrian's route and position intact while this paused shot is open.
      const visible = !portrait && (!camera || person.normal.dot(cameraNormal) > .05);
      person.actor.root.visible = visible;
      person.poseTime += dt;
      const near = !camera || camera.position.distanceTo(person.actor.root.position) < 9;
      const step = person.cycle.advance(person.actualSpeed, dt, { active, reducedMotion: !motion });
      if (!visible || (!near && person.poseTime < .16)) continue;
      const poseDelta = person.poseTime; person.poseTime = 0;
      const idle = motion && person.state === 'waiting' ? Math.sin(time * .9 + person.id * 1.7) * .018 : 0;
      person.actor.pose(step, idle, 0, { phase: person.cycle.phase, strength: person.cycle.strength * (motion ? 1 : .28 / .59),
        run: person.cycle.run, state: person.cycle.state });
      person.actor.root.updateMatrixWorld(true);
      if (near && person.actor.getFootContacts && person.actor.applyFootSupport) {
        const surfaceQuery = typeof querySurface === 'function' ? point => querySurface(point) : point => {
          const radial = point.clone().normalize();
          return { point: radial.clone().multiplyScalar(typeof groundRadius === 'function' ? groundRadius(radial) : groundRadius ?? radius), normal: radial };
        };
        const support = person.support.update({ feet: person.actor.getFootContacts(), normal: person.normal,
          heading: person.heading, phase: person.cycle.phase, strength: person.cycle.strength,
          run: person.cycle.run, speed: person.actualSpeed, delta: poseDelta, active, grounded: true, querySurface: surfaceQuery,
          canReach:person.actor.canReachFootTarget });
        person.actor.applyFootSupport(support);
        person.actor.root.updateMatrixWorld(true);
        person.support.measure(person.actor.getFootContacts());
      } else person.support.reset();
    }
  }

  function snapshot() {
    return { count: people.filter(person => person.enabled).length, queueLength: queue.length,
      searchCount, avoidanceSearchCount, maxSearchesPerTick, cachedSegments: routeCache.size, cachedWalkabilityCells: staticCells.size,
      graphBuildMilliseconds, maximumExpandedNodes,
      pathSearchMilliseconds: { maximum: maximumSearchMilliseconds, mean: searchCount ? totalSearchMilliseconds / searchCount : 0 },
      routes: families.map(family => ({ id: family.id, activity: family.activity, graphNodes: family.graph.nodes.length, graphEdges: family.graph.edges,
        points: family.points.map(point => ({ name: point.name, normal: point.normal.toArray(),
          lon: MathUtils.radToDeg(Math.atan2(point.normal.x, point.normal.z)), lat: MathUtils.radToDeg(Math.asin(point.normal.y)) })) })),
      people: people.map(person => ({ id: person.id, family: person.family.id, state: person.state,
        activity: person.family.activity, normal: person.normal.toArray(), heading: person.heading.toArray(),
        destination: person.family.points[person.destination].name, speed: person.actualSpeed,
        nextCorner: person.route[person.routeIndex]?.toArray() ?? null, routeIndex: person.routeIndex, recoveryRemaining: Math.max(0,person.recoveryUntil-time),
        phase: person.cycle.phase, motionState: person.cycle.state, waitReason: person.waitReason,
        waited: person.waited, recoveries: person.recoveries, travelled: person.distanceTravelled,
        arrivals: person.arrivals, destinationsVisited: [...person.destinationsVisited], stalledFor: person.stalledFor,
        maximumFrameTravel: person.maxFrameTravel, footSupport: person.support.snapshot() })) };
  }

  function reset() {
    time = 0; decisionTime = .25; queue.length = 0;
    for (const person of people) {
      person.node = person.destination = person.id % 2; person.direction = person.id % 2 ? -1 : 1;
      person.normal.copy(person.family.points[person.node].normal);
      person.route = []; person.routeIndex = 0; person.state = 'waiting'; person.wait = 1.3 + person.id * .7;
      person.waited = person.actualSpeed = person.distanceTravelled = person.maxFrameTravel = 0;
      person.arrivals = person.lastArrivalAt = 0; person.destinationsVisited = new Set([person.node]); person.stalledFor = 0; person.cornerBest = Infinity;
      person.recoveryUntil = person.recoveries = 0; person.waitReason = null; person.cycle.reset(); person.support.reset(); place(person);
    }
  }
  return { update, snapshot, reset };
}
