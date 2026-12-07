import { makeCast, castColors } from "./planet-characters.js";
import * as THREE from 'three';
import { greatCircleLeg, sampleLeg } from './harbour-navigation.js';
import { FERRY_DOCKS, HARBOUR_SITES } from './harbour-sites.js';
import { createFerryVoyage } from './planet-ferry.js';
import { RADIUS, normalAt, stops } from './planet-map.js';
import { OPTIONAL_DISCOVERIES } from './planet-story.js';
import { createPlanetWorld } from './planet-world.js';
import { createFollowPose, FOLLOW_ELEVATION, MIN_ELEVATION, MAX_ELEVATION, visibleAboveGlobe } from './planet-camera.js';
import { createCameraObstacles } from './camera-obstacles.js';
import { createStreetNavigation } from './street-navigation.js';

const { clamp, damp, lerp } = THREE.MathUtils;
const NORTH = new THREE.Vector3(0, 1, 0);
const EAST = new THREE.Vector3(1, 0, 0);
const ORIGIN = new THREE.Vector3();
const INTRO_NORMAL = normalAt(-22, -8);
const INTRO_ROLL = new THREE.Matrix4().makeRotationZ(-0.19);
const HARBOR_NORMAL = normalAt(10, -7);
const SPAWN = normalAt(-8.6, -17.6);
const PITCH = FOLLOW_ELEVATION;
const ARRIVAL_SECONDS = 6.3;
const FERRY_REACH = 2.35;
const WALK_SPEED = 3.5;
const RUN_SPEED = 6.1;
const GUIDE_REFRESH = Math.cos(1.3 / RADIUS);
const GUIDE_CORNER = Math.cos(0.04 / RADIUS);
const DIRECTIONS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']);

function localNorth(normal, out) {
  const axis = Math.abs(normal.y) > 0.99 ? EAST : NORTH;
  return out.copy(axis).addScaledVector(normal, -axis.dot(normal)).normalize();
}

export function createPlanetRuntime({ canvas, onFrame, onInteract, onFerryArrival, onError }) {
  const nothing = () => {};
  const noRuntime = {
    setMode: nothing, setPosition: nothing, setJoystick: nothing,
    resetView: nothing, setTarget: nothing, setFlags: nothing, showArrival: nothing, startFerry: () => false, setGuidedWalk: () => false,
  };
  let renderer, world;
  const scene = new THREE.Scene();
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    world = createPlanetWorld(scene);
  } catch (error) {
    renderer?.dispose();
    onError?.(error);
    return noRuntime;
  }
  const landWalkable = world.canWalk ?? (() => true);

  const camera = new THREE.PerspectiveCamera(20, 1, 0.12, 320);
  const followPose = createFollowPose();
  const obstacles = createCameraObstacles(scene);
  const footProbe = new THREE.Vector3();
  function canWalk(radial, radius = 0.20) {
    if (!landWalkable(radial)) return false;
    // Step over the existing low pavements; the torso capsule fits the miniature lanes.
    footProbe.copy(radial).multiplyScalar(world.surfaceRadius(radial) + 0.45);
    return obstacles.canOccupy(footProbe, radial, { radius });
  }
  const streets = createStreetNavigation((radial) => canWalk(radial, 0.22));
  const poseMatrix = new THREE.Matrix4();
  const transport = new THREE.Quaternion();
  const desiredOrbit = new THREE.Quaternion();
  const lookFrom = new THREE.Vector3();
  const lookDirection = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const aimTarget = new THREE.Vector3();
  const desiredEye = new THREE.Vector3();
  const obstructionDirection = new THREE.Vector3();
  const visibilityOrigin = new THREE.Vector3();
  const visibilityRay = new THREE.Vector3();
  const normal = SPAWN.clone();
  const nextNormal = new THREE.Vector3();
  const forward = localNorth(normal, new THREE.Vector3());
  const heading = forward.clone();
  const tangent = new THREE.Vector3();
  const routeOrigin = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const sideways = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const temp = new THREE.Vector3();
  const move = new THREE.Vector2();
  const joystick = new THREE.Vector2();
  const keys = new Set();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const makeCharacter = makeCast();
  const hero = makeCharacter({
    coat: 0xf0bd58, hat: 0xc94c43, pants: 0x286b66, skin: 0xdda57b, accessory: 'mail', scale: 0.98,
  });
  scene.add(hero.root);

  const stopLocations = [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES].map((stop, index) => {
    const radial = normalAt(stop.lon, stop.lat);
    const approach = stop.type === 'ferry' ? normalAt(stop.lon, stop.lat + (stop.bank === 'island' ? -3.2 : 3.2)) : radial;
    const walkRadial = streets.nearestWalkable(approach, 3.5) ?? radial;
    if (!stop.person) return { ...stop, radial, walkRadial };
    const side = new THREE.Vector3().crossVectors(NORTH, radial).normalize();
    const offset = stops.includes(stop) ? 0.072 : 0.0;
    const residentRadial = radial.clone().multiplyScalar(Math.cos(offset)).addScaledVector(side, Math.sin(offset));
    residentRadial.copy(streets.nearestWalkable(residentRadial, 3.0) ?? residentRadial);
    const actor = makeCharacter({ ...castColors[index % castColors.length], scale: 0.89 });
    const actorForward = localNorth(residentRadial, new THREE.Vector3()).negate();
    scene.add(actor.root);
    return { ...stop, radial, walkRadial, residentRadial, actor, actorForward };
  });
  const residents = stopLocations.filter((stop) => stop.actor);

  const guide = new THREE.Group();
  const trailTip = new THREE.ConeGeometry(0.175, 0.40, 3);
  trailTip.rotateX(Math.PI / 2);
  const trailMaterial = new THREE.MeshBasicMaterial({ color: 0xf7ba63 });
  for (let i = 0; i < 7; i += 1) guide.add(new THREE.Mesh(trailTip, trailMaterial));
  scene.add(guide);

  let viewport = canvas.getBoundingClientRect();
  let mode = 'intro';
  let intro = true;
  let pitch = PITCH;
  let zoom = 1;
  let currentZoom = 1;
  let boomDistance = 8.6;
  let clearancePitch = PITCH;
  let lastOrbitTime = -Infinity;
  let playBlend = 0;
  let arrivalBlend = 0;
  let arrivalStart = null;
  let ferryArrival = 0;
  let ferry = null;
  let ferryBlend = 0;
  let landed = null;
  let time = 0;
  let lastTime;
  let stepPhase = 0;
  let stepStrength = 0;
  let drag = null;
  let target = null;
  let orientOnTarget = false;
  let routeTarget = null;
  let lastBlockedRefresh = -Infinity;
  let guideRoute = [];
  let flags = {};
  let guidedWalk = false;
  let blockedSeconds = 0;

  poseMatrix.lookAt(INTRO_NORMAL, ORIGIN, NORTH).multiply(INTRO_ROLL);
  camera.quaternion.setFromRotationMatrix(poseMatrix);

  function resize() {
    viewport = canvas.getBoundingClientRect();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, viewport.width < 760 ? 1.45 : 1.75));
    renderer.setSize(Math.max(1, viewport.width), Math.max(1, viewport.height), false);
  }

  function place(object, radial, facing, height = 0) {
    object.position.copy(radial).multiplyScalar(world.surfaceRadius(radial) + height);
    sideways.crossVectors(radial, facing).normalize();
    poseMatrix.makeBasis(sideways, radial, facing);
    object.quaternion.setFromRotationMatrix(poseMatrix);
  }

  function releaseDrag() {
    if (!drag) return;
    const id = drag.id;
    drag = null;
    lastOrbitTime = time;
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }

  function clearInput() {
    keys.clear();
    joystick.set(0, 0);
    guidedWalk = false;
    releaseDrag();
  }

  function setMode(nextMode) {
    if (mode === nextMode) return;
    if (nextMode === 'intro' && ferry) setPosition(ferry.voyage.departure.toArray());
    mode = nextMode;
    if (nextMode !== 'paused') intro = nextMode === 'intro';
    if (nextMode !== 'play') arrivalStart = null;
    clearInput();
  }

  function setPosition(position) {
    if (!Array.isArray(position) || position.length !== 3 || !position.every(Number.isFinite)) return;
    temp.fromArray(position);
    if (temp.lengthSq() < 0.01) return;
    ferry = null;
    guidedWalk = false;
    routeTarget = null;
    temp.normalize();
    normal.copy(streets.nearestWalkable(temp, 5) ?? temp);
    // Enter the street facing the next delivery, so the starting camera looks
    // along the waterfront instead of being forced above the tower behind it.
    forward.crossVectors(NORTH, normal).normalize();
    if (forward.lengthSq() < 0.01) localNorth(normal, forward);
    heading.copy(forward);
    orientOnTarget = true;
    faceNextDelivery();
  }

  function setJoystick(x, y) {
    if (mode !== 'play' || ferry || !Number.isFinite(x) || !Number.isFinite(y)) return;
    joystick.set(x, y).clampLength(0, 1);
    if (joystick.lengthSq() > 0.01) { arrivalStart = null; guidedWalk = false; }
  }

  function resetView() {
    arrivalStart = null;
    forward.copy(heading);
    pitch = PITCH;
    zoom = 1;
    lastOrbitTime = time;
  }

  function setTarget(id) {
    const nextTarget = stopLocations.find((stop) => stop.id === id) ?? null;
    if (target !== nextTarget) guidedWalk = false;
    target = nextTarget;
    faceNextDelivery();
  }

  function faceNextDelivery() {
    if (!orientOnTarget || !target) return;
    tangent.copy(target.walkRadial).addScaledVector(normal, -normal.dot(target.walkRadial));
    if (tangent.lengthSq() > 1e-6) {
      forward.copy(tangent).normalize();
      heading.copy(forward);
    }
    orientOnTarget = false;
  }

  function setGuidedWalk(enabled) {
    guidedWalk = Boolean(enabled && target && mode === 'play' && !ferry);
    blockedSeconds = 0;
    arrivalStart = null;
    return guidedWalk;
  }

  function setFlags(nextFlags) {
    flags = nextFlags ?? {};
  }

  function showArrival() {
    if (intro || ferry || !flags.beaconLit) return;
    clearInput();
    arrivalStart = time;
    ferryArrival += 1;
  }

  function startFerry(fromId) {
    if (mode !== 'play' || ferry || arrivalStart !== null) return false;
    const from = FERRY_DOCKS.find(({ id }) => id === fromId);
    const to = FERRY_DOCKS.find(({ id }) => id !== fromId);
    if (!from || !to) return false;
    const dock = stopLocations.find(({ id }) => id === fromId);
    if (Math.acos(clamp(normal.dot(dock.walkRadial), -1, 1)) * RADIUS > FERRY_REACH) return false;
    const destinationDock = stopLocations.find(({ id }) => id === to.id);
    const voyage = createFerryVoyage(from, to, normal, world.surfaceRadius, { fromLand: dock.walkRadial, toLand: destinationDock.walkRadial });
    ferry = { voyage, fromId, toId: to.id, progress: 0 };
    clearInput();
    return true;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('blur', clearInput);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearInput(); });
  window.addEventListener('keydown', (event) => {
    if (mode !== 'play' || event.ctrlKey || event.altKey || event.metaKey) return;
    const element = event.target;
    if (element instanceof HTMLElement && (element.isContentEditable || element.matches('input, textarea, select'))) return;
    const code = event.code;
    if (!ferry && (code === 'ShiftLeft' || code === 'ShiftRight')) keys.add(code);
    if (DIRECTIONS.has(code)) {
      event.preventDefault();
      if (ferry) return;
      arrivalStart = null;
      guidedWalk = false;
      keys.add(code);
      if (element !== canvas) canvas.focus({ preventScroll: true });
    }
    const spaceOnButton = code === 'Space' && element instanceof HTMLElement && element.closest('button, a, [role="button"]');
    if ((code === 'KeyE' || code === 'Space') && !spaceOnButton) {
      event.preventDefault();
      if (ferry) return;
      if (arrivalStart !== null) arrivalStart = null;
      else if (!event.repeat) onInteract?.();
    }
  });
  window.addEventListener('keyup', (event) => keys.delete(event.code));

  canvas.addEventListener('pointerdown', (event) => {
    if (mode !== 'play' || drag || event.button !== 0) return;
    arrivalStart = null;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    lastOrbitTime = time;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (mode !== 'play' || drag?.id !== event.pointerId) return;
    forward.applyAxisAngle(normal, (event.clientX - drag.x) * 0.005);
    pitch = clamp(pitch + (event.clientY - drag.y) * 0.004, MIN_ELEVATION, MAX_ELEVATION);
    lastOrbitTime = time;
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(eventName, (event) => {
      if (drag?.id === event.pointerId) releaseDrag();
    });
  }
  canvas.addEventListener('wheel', (event) => {
    if (mode !== 'play') return;
    arrivalStart = null;
    event.preventDefault();
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.height : 1;
    zoom = clamp(zoom * Math.exp(-event.deltaY * scale * 0.0012), 0.72, 1.32);
  }, { passive: false });
  canvas.addEventListener('webglcontextlost', () => {
    renderer.setAnimationLoop(null);
    setMode('paused');
    onError?.(new Error('The WebGL context was lost.'));
  });

  function moveOnSphere(next, facing, delta) {
    // Parallel transport keeps the camera and character heading continuous at either pole.
    transport.setFromUnitVectors(normal, next);
    normal.copy(next);
    forward.applyQuaternion(transport).normalize();
    heading.applyQuaternion(transport);
    const turn = Math.atan2(temp.crossVectors(heading, facing).dot(normal), heading.dot(facing));
    heading.applyAxisAngle(normal, turn * (1 - Math.exp(-16 * delta))).normalize();
  }

  function walkAlong(x, y, speed, delta, leavingWater) {
    direction.copy(forward).multiplyScalar(y).addScaledVector(sideways, x).normalize();
    const arc = speed * delta / RADIUS;
    const cosine = Math.cos(arc);
    const sine = Math.sin(arc);
    nextNormal.copy(normal).multiplyScalar(cosine).addScaledVector(direction, sine).normalize();
    if (!canWalk(nextNormal) && !leavingWater) return false;
    tangent.copy(direction).multiplyScalar(cosine).addScaledVector(normal, -sine);
    moveOnSphere(nextNormal, tangent, delta);
    return true;
  }

  function updateWalking(delta) {
    const right = keys.has('KeyD') || keys.has('ArrowRight');
    const left = keys.has('KeyA') || keys.has('ArrowLeft');
    const down = keys.has('KeyS') || keys.has('ArrowDown');
    const up = keys.has('KeyW') || keys.has('ArrowUp');
    const running = keys.has('ShiftLeft') || keys.has('ShiftRight');
    move.set(Number(right) - Number(left) + joystick.x, Number(up) - Number(down) - joystick.y).clampLength(0, 1);
    if (guidedWalk && target) {
      const remaining = Math.acos(clamp(normal.dot(target.walkRadial), -1, 1)) * RADIUS;
      if (remaining < 0.5) {
        guidedWalk = false;
        return 0;
      }
      if (target !== routeTarget || !guideRoute.length) {
        guideRoute = streets.findRoute(normal, target.walkRadial);
        routeTarget = target;
        routeOrigin.copy(normal);
      }
      if (!guideRoute.length) { guidedWalk = false; return 0; }
      while (guideRoute.length > 1 && normal.distanceTo(guideRoute[0]) * RADIUS < 0.04) guideRoute.shift();
      tangent.copy(guideRoute[0]).addScaledVector(normal, -normal.dot(guideRoute[0])).normalize();
      sideways.crossVectors(forward, normal).normalize();
      move.set(tangent.dot(sideways), tangent.dot(forward)).normalize();
    }
    let speed = move.length() * (guidedWalk ? WALK_SPEED : running ? RUN_SPEED : WALK_SPEED);
    if (guidedWalk && delta > 0) speed = Math.min(speed, Math.acos(clamp(normal.dot(guideRoute[0]), -1, 1)) * RADIUS / delta);
    if (speed < 0.001) return 0;
    sideways.crossVectors(forward, normal).normalize();
    const leavingWater = !landWalkable(normal);
    if (walkAlong(move.x, move.y, speed, delta, leavingWater)) { blockedSeconds = 0; return speed; }
    if (guidedWalk) {
      blockedSeconds += delta;
      if (blockedSeconds > 1.2) guidedWalk = false;
    }
    if (target && time - lastBlockedRefresh >= 0.13) {
      routeTarget = null;
      lastBlockedRefresh = time;
    }
    if (move.x && move.y) {
      const xSpeed = speed * Math.abs(move.x);
      const ySpeed = speed * Math.abs(move.y);
      if (walkAlong(move.x, 0, xSpeed, delta, false)) return xSpeed;
      if (walkAlong(0, move.y, ySpeed, delta, false)) return ySpeed;
    }
    return 0;
  }

  function updatePlayer(delta, motionOff) {
    let speed = 0;
    let lift = 0;
    if (ferry) {
      const { voyage } = ferry;
      const drift = mode === 'play' ? delta : 0;
      ferry.progress = voyage.advance(drift, motionOff);
      const { rider } = voyage;
      moveOnSphere(rider.normal, rider.heading, drift);
      speed = mode === 'play' ? rider.speed : 0;
      lift = rider.lift;
      if (ferry.progress >= 1) {
        normal.copy(voyage.landing);
        landed = { fromId: ferry.fromId, toId: ferry.toId, position: normal.toArray() };
        ferry = null;
      }
    } else if (mode === 'play') {
      speed = updateWalking(delta);
    }

    stepStrength = damp(stepStrength, clamp(speed / WALK_SPEED, 0, 1), 15, delta);
    stepPhase += delta * (speed > WALK_SPEED ? 15 : 10.8);
    hero.pose(Math.sin(stepPhase) * stepStrength * (motionOff ? 0.28 : 0.59), 0);
    place(hero.root, normal, heading, lift);

    for (const [index, stop] of residents.entries()) {
      const radial = stop.residentRadial;
      if (radial.dot(normal) > 0.90) {
        const toward = tangent.copy(normal).addScaledVector(radial, -normal.dot(radial));
        if (toward.lengthSq() > 0.001) {
          stop.actorForward.lerp(toward.normalize(), 1 - Math.exp(-4 * delta)).normalize();
        }
      }
      place(stop.actor.root, radial, stop.actorForward);
      stop.actor.pose(0, mode === 'paused' || motionOff ? 0 : Math.sin(time * 1.8 + index * 1.7) * 0.045);
    }
  }

  function updateCamera(delta, motionOff) {
    const cameraRate = motionOff ? 1 : 1 - Math.exp(-12 * delta);
    playBlend = motionOff ? Number(!intro) : damp(playBlend, Number(!intro), 6.3, delta);
    currentZoom = damp(currentZoom, zoom, 14, delta);
    const arrivalElapsed = arrivalStart === null ? 0 : time - arrivalStart;
    if (arrivalElapsed >= ARRIVAL_SECONDS) arrivalStart = null;
    const scenic = arrivalStart !== null;
    arrivalBlend = motionOff ? Number(scenic) : damp(arrivalBlend, Number(scenic), 5.6, delta);
    ferryBlend = motionOff ? Number(Boolean(ferry)) : damp(ferryBlend, Number(Boolean(ferry)), 4.4, delta);

    // Recenter only after releasing manual movement, or while a route/boat steers.
    // Chasing heading during held A/D would continually rotate the movement basis.
    const manualMovement = [...DIRECTIONS].some((key) => keys.has(key)) || joystick.lengthSq() > 0.01;
    if (mode === 'play' && !intro && !scenic && !drag && time - lastOrbitTime > 1.4 && (guidedWalk || ferry || (!manualMovement && !motionOff))) {
      const turn = Math.atan2(temp.crossVectors(forward, heading).dot(normal), forward.dot(heading));
      const step = clamp(turn * (1 - Math.exp(-2.4 * delta)), -0.65 * delta, 0.65 * delta);
      forward.applyAxisAngle(normal, step).normalize();
    }

    const aspect = Math.max(0.1, viewport.width / Math.max(1, viewport.height));
    const poseOptions = { position: hero.root.position, normal, forward, aspect, zoom: currentZoom, elevation: pitch, ferry: ferryBlend };
    let follow = followPose.sample(poseOptions);
    let desiredPitch = pitch;
    let bestDistance = obstacles.constrainDistance(follow.focus, follow.back, follow.distance);
    function bodyVisible(pose) {
      visibilityOrigin.copy(hero.root.position).addScaledVector(normal, 0.35);
      visibilityRay.subVectors(pose.eye, visibilityOrigin);
      const length = visibilityRay.length();
      return obstacles.constrainDistance(visibilityOrigin, visibilityRay, length) >= length - 0.05;
    }
    let clearBody = bodyVisible(follow);
    // Look over nearby eaves before shortening the boom into the courier's head.
    // This also lets an old save in a narrow alley open with a usable view.
    for (let angle = pitch + 0.14; (!clearBody || bestDistance < follow.distance * 0.86) && angle <= MAX_ELEVATION + 0.14; angle += 0.14) {
      const candidate = Math.min(angle, MAX_ELEVATION);
      follow = followPose.sample({ ...poseOptions, elevation: candidate });
      const available = obstacles.constrainDistance(follow.focus, follow.back, follow.distance);
      const visible = bodyVisible(follow);
      if (available > bestDistance + 0.08 || (visible && !clearBody && available > 3.2)) {
        bestDistance = available; desiredPitch = candidate; clearBody = visible;
      }
    }
    clearancePitch = desiredPitch > clearancePitch || motionOff ? desiredPitch : damp(clearancePitch, desiredPitch, 2.8, delta);
    follow = followPose.sample({ ...poseOptions, elevation: Math.max(pitch, clearancePitch) });
    const safeDistance = obstacles.constrainDistance(follow.focus, follow.back, follow.distance);
    // Pull in immediately at an obstruction and ease back out once it clears.
    boomDistance = safeDistance < boomDistance || motionOff ? safeDistance : damp(boomDistance, safeDistance, 3.5, delta);
    follow.eye.copy(follow.focus).addScaledVector(follow.back, boomDistance);
    let targetFov;

    if (intro) {
      lookFrom.copy(INTRO_NORMAL).applyAxisAngle(NORTH, motionOff ? 0 : Math.sin(time * 0.19) * 0.045);
      poseMatrix.lookAt(lookFrom, ORIGIN, NORTH).multiply(INTRO_ROLL);
      aimTarget.set(0, 0, 0);
      targetFov = 20;
    } else if (scenic) {
      const sweep = motionOff ? 0 : lerp(0.11, -0.11, arrivalElapsed / ARRIVAL_SECONDS);
      lookFrom.copy(HARBOR_NORMAL).applyAxisAngle(NORTH, sweep);
      poseMatrix.lookAt(lookFrom, ORIGIN, NORTH);
      aimTarget.set(0, 0, 0);
      targetFov = 24;
    } else {
      poseMatrix.lookAt(follow.eye, follow.focus, normal);
      aimTarget.copy(follow.focus);
      targetFov = follow.fov;
    }

    desiredOrbit.setFromRotationMatrix(poseMatrix);
    camera.quaternion.slerp(desiredOrbit, safeDistance < 3.2 && !intro && !scenic ? 1 : cameraRate);
    aim.lerp(aimTarget, cameraRate);
    lookDirection.set(0, 0, 1).applyQuaternion(camera.quaternion);
    const wide = clamp((viewport.width - 680) / 400, 0, 1) * clamp((aspect - 0.92) / 0.48, 0, 1);
    const introHeight = Math.max(49, 48 / aspect);
    const scenicHeight = Math.max(48, 44 / aspect);
    const introDistance = introHeight / (2 * Math.tan(THREE.MathUtils.degToRad(10)));
    const scenicDistance = scenicHeight / (2 * Math.tan(THREE.MathUtils.degToRad(12)));
    const distance = lerp(introDistance, lerp(boomDistance, scenicDistance, arrivalBlend), playBlend);
    desiredEye.copy(aim).addScaledVector(lookDirection, distance);
    // A transition between distant planet views and the courier stays above the globe.
    temp.copy(desiredEye).normalize();
    const minimumRadius = world.surfaceRadius(temp) + 0.45;
    if (desiredEye.length() < minimumRadius) desiredEye.copy(temp).multiplyScalar(minimumRadius);
    camera.position.copy(desiredEye);
    if (playBlend > 0.995 && arrivalBlend < 0.005) {
      obstructionDirection.subVectors(camera.position, follow.focus);
      const actualDistance = obstructionDirection.length();
      obstructionDirection.normalize();
      const clearDistance = obstacles.constrainDistance(follow.focus, obstructionDirection, actualDistance);
      if (clearDistance < 3.2 && safeDistance >= 3.2) {
        // A lagging orbit can still sit behind the wall we just raised the boom over.
        // Adopt the clear pose instead of squeezing the camera into the character.
        camera.position.copy(follow.eye);
        camera.quaternion.copy(follow.rotation);
        aim.copy(follow.focus);
      } else if (clearDistance < actualDistance) camera.position.copy(follow.focus).addScaledVector(obstructionDirection, clearDistance);
    }

    const portraitCenter = clamp(0.128 + (225 + viewport.width * 0.4) / Math.max(1, viewport.height), 0.56, 0.70);
    const introShiftY = viewport.width <= 700 && aspect < 1 ? 0.50 - portraitCenter : 0.045 * (1 - wide);
    camera.fov = motionOff ? targetFov : damp(camera.fov, targetFov, 6.3, delta);
    camera.aspect = aspect;
    camera.setViewOffset(viewport.width, viewport.height, -viewport.width * wide * 0.16 * (1 - playBlend), viewport.height * introShiftY * (1 - playBlend), viewport.width, viewport.height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  function updateGuidance() {
    let distance = null;
    let bearing = 0;
    guide.visible = mode === 'play' && !ferry && arrivalStart === null && Boolean(target) && flags.trail !== false;
    if (target && !ferry) {
      const cosine = clamp(normal.dot(target.walkRadial), -1, 1);
      distance = Math.acos(cosine) * RADIUS;
      if (target !== routeTarget || (!guidedWalk && routeOrigin.dot(normal) < GUIDE_REFRESH)
        || (guideRoute.length > 1 && guideRoute[0].dot(normal) > GUIDE_CORNER)) {
        guideRoute = streets.findRoute(normal, target.walkRadial);
        routeOrigin.copy(normal);
        routeTarget = target;
      }
      if (!guideRoute.length) { guide.visible = false; return { distance, bearing }; }
      const firstLeg = greatCircleLeg(normal, guideRoute[0]);
      tangent.copy(firstLeg.angle > 1e-5 ? firstLeg.direction : forward);
      sideways.crossVectors(forward, normal).normalize();
      bearing = Math.atan2(tangent.dot(sideways), tangent.dot(forward));

      if (guide.visible) {
        let leg = firstLeg;
        let endIndex = 0;
        let previousAngle = 0;
        let walkable = true;
        for (const [index, marker] of guide.children.entries()) {
          const arc = (1.85 + index * 1.42) / RADIUS;
          while (arc > previousAngle + leg.angle && endIndex < guideRoute.length - 1) {
            previousAngle += leg.angle;
            leg = greatCircleLeg(guideRoute[endIndex], guideRoute[endIndex + 1]);
            endIndex += 1;
          }
          const onLastLeg = endIndex === guideRoute.length - 1;
          marker.visible = walkable && (!onLastLeg || arc < previousAngle + leg.angle - 1.9 / RADIUS);
          if (!marker.visible) continue;
          sampleLeg(leg, arc - previousAngle, temp, direction);
          walkable = canWalk(temp);
          marker.visible = walkable;
          if (!walkable) continue;
          place(marker, temp, direction, 0.12);
        }
      }
    }
    return { distance, bearing };
  }

  function frameWaypoints() {
    return stopLocations.map((stop) => {
      const { id, radial } = stop;
      const markerNormal = stop.residentRadial ?? radial;
      temp.copy(markerNormal).multiplyScalar(world.surfaceRadius(markerNormal) + 2.4);
      const aboveHorizon = visibleAboveGlobe(camera.position, temp, RADIUS + 0.08);
      projected.copy(temp).project(camera);
      return {
        id,
        x: viewport.left + (projected.x + 1) * viewport.width * 0.5,
        y: viewport.top + (1 - projected.y) * viewport.height * 0.5,
        visible: aboveHorizon && projected.z >= -1 && projected.z <= 1 && Math.abs(projected.x) < 1.02 && Math.abs(projected.y) < 1.02,
        distance: Math.acos(clamp(normal.dot(stop.walkRadial), -1, 1)) * RADIUS,
      };
    });
  }

  resize();
  renderer.setAnimationLoop((timestamp) => {
    const delta = lastTime === undefined ? 0 : clamp((timestamp - lastTime) / 1000, 0, 0.045);
    lastTime = timestamp;
    time += delta;
    try {
      const motionOff = reducedMotion.matches || flags.motion === false;
      updatePlayer(delta, motionOff);
      updateCamera(delta, motionOff);
      const guidance = updateGuidance();
      world.animate(time, { ...flags, motion: !motionOff, ferryArrival, ferryRide: ferry?.voyage.boat ?? null });
      renderer.render(scene, camera);
      onFrame?.({
        position: (ferry?.voyage.departure ?? normal).toArray(),
        waypoints: frameWaypoints(),
        arrival: arrivalStart !== null,
        guidedWalk,
        ferry: ferry ? { fromId: ferry.fromId, toId: ferry.toId, progress: ferry.progress } : null,
        ...guidance,
      });
      if (landed) {
        const arrival = landed;
        landed = null;
        onFerryArrival?.(arrival);
      }
    } catch (error) {
      renderer.setAnimationLoop(null);
      setMode('paused');
      onError?.(error);
    }
  });

  return { setMode, setPosition, setJoystick, resetView, setTarget, setFlags, showArrival, startFerry, setGuidedWalk };
}
