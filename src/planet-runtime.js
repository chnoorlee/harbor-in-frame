import * as THREE from 'three';
import { findHarbourRoute, greatCircleLeg, sampleLeg } from './harbour-navigation.js';
import { FERRY_DOCKS, HARBOUR_SITES } from './harbour-sites.js';
import { createFerryVoyage } from './planet-ferry.js';
import { RADIUS, normalAt, stops } from './planet-map.js';
import { OPTIONAL_DISCOVERIES } from './planet-story.js';
import { createPlanetWorld } from './planet-world.js';

const { clamp, damp, lerp } = THREE.MathUtils;
const NORTH = new THREE.Vector3(0, 1, 0);
const EAST = new THREE.Vector3(1, 0, 0);
const ORIGIN = new THREE.Vector3();
const INTRO_NORMAL = normalAt(-22, -8);
const INTRO_ROLL = new THREE.Matrix4().makeRotationZ(-0.19);
const HARBOR_NORMAL = normalAt(10, -7);
const SPAWN = normalAt(-8.6, -17.6);
const PITCH = 0.59;
const ARRIVAL_SECONDS = 6.3;
const FERRY_REACH = 2.35;
const WALK_SPEED = 7.8;
const RUN_SPEED = 12.2;
const GUIDE_REFRESH = Math.cos(0.36 / RADIUS);
const GUIDE_CORNER = Math.cos(0.24 / RADIUS);
const DIRECTIONS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']);

function localNorth(normal, out) {
  const axis = Math.abs(normal.y) > 0.99 ? EAST : NORTH;
  return out.copy(axis).addScaledVector(normal, -axis.dot(normal)).normalize();
}

function makeCast() {
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const round = new THREE.SphereGeometry(1, 10, 7);
  const cap = new THREE.CylinderGeometry(1, 1, 1, 12);
  const circle = new THREE.CircleGeometry(1, 20);
  const shadow = new THREE.MeshBasicMaterial({ color: 0x173b3d, transparent: true, opacity: 0.20, depthWrite: false });
  const materials = new Map();
  const ink = 0x274140;
  const cream = 0xffe9bf;

  function piece(parent, geometry, color, size, position) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    const mesh = new THREE.Mesh(geometry, materials.get(color));
    mesh.scale.set(...size);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  return function character({ coat, hat, pants, skin, accessory, scale = 1 }) {
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);
    root.scale.setScalar(scale);

    const contact = new THREE.Mesh(circle, shadow);
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = 0.038;
    contact.scale.set(0.45, 0.34, 1);
    root.add(contact);

    piece(body, round, coat, [0.38, 0.43, 0.26], [0, 1.08, 0]);
    piece(body, round, skin, [0.28, 0.31, 0.27], [0, 1.63, 0]);
    piece(body, round, hat, [0.32, 0.18, 0.29], [0, 1.80, -0.02]);
    piece(body, cap, hat, [0.29, 0.045, accessory === 'camera' ? 0.23 : 0.32], [0, 1.735, accessory === 'camera' ? 0.15 : 0]);
    piece(body, cube, pants, [0.48, 0.29, 0.35], [0, 0.77, 0]);
    for (const side of [-1, 1]) {
      piece(body, round, ink, [0.024, 0.034, 0.025], [side * 0.102, 1.64, 0.251]);
    }

    if (accessory === 'mail') {
      const strap = piece(body, cube, 0x805633, [0.065, 0.72, 0.04], [0, 1.15, 0.26]);
      strap.rotation.z = -0.59;
      piece(body, cube, 0x99653e, [0.38, 0.33, 0.19], [0.31, 0.88, 0.08]);
      piece(body, cube, cream, [0.26, 0.16, 0.025], [0.31, 0.98, 0.184]);
      const fold = piece(body, cube, 0xc94c43, [0.09, 0.06, 0.027], [0.31, 0.98, 0.20]);
      fold.rotation.z = Math.PI / 4;
      piece(body, cube, cream, [0.1, 0.06, 0.045], [0, 1.81, 0.265]);
    } else if (accessory === 'camera') {
      const strap = piece(body, cube, ink, [0.052, 0.47, 0.04], [0.015, 1.17, 0.252]);
      strap.rotation.z = -0.52;
      piece(body, cube, ink, [0.28, 0.19, 0.13], [0.09, 0.97, 0.29]);
      piece(body, round, cream, [0.07, 0.07, 0.04], [0.09, 0.97, 0.36]);
      piece(body, round, hat, [0.24, 0.27, 0.14], [0, 1.09, -0.25]);
    } else {
      piece(body, cube, accessory, [0.29, 0.09, 0.039], [0, 1.25, 0.25]);
    }

    const legs = [];
    const arms = [];
    for (const side of [-1, 1]) {
      const leg = new THREE.Group();
      const arm = new THREE.Group();
      leg.position.set(side * 0.145, 0.73, 0);
      arm.position.set(side * 0.34, 1.27, 0);
      arm.rotation.z = side * 0.15;
      body.add(leg, arm);
      piece(leg, round, pants, [0.12, 0.26, 0.13], [0, -0.28, 0]);
      piece(leg, round, ink, [0.13, 0.09, 0.19], [0, -0.62, 0.045]);
      piece(arm, round, coat, [0.112, 0.22, 0.108], [0, -0.15, 0]);
      piece(arm, round, skin, [0.094, 0.14, 0.104], [0, -0.38, 0.044]);
      legs.push(leg);
      arms.push(arm);
    }

    function pose(step, idle) {
      body.position.y = Math.abs(step) * 0.17;
      legs[0].rotation.x = step;
      legs[1].rotation.x = -step;
      arms[0].rotation.x = -step * 0.72 + idle;
      arms[1].rotation.x = step * 0.72 - idle;
    }

    return { root, pose };
  };
}

const castColors = [
  { coat: 0x365f63, hat: 0xf6ebc5, pants: 0x415359, skin: 0xc78962, accessory: 0xe0b965 },
  { coat: 0x5a7d4c, hat: 0x364f4a, pants: 0x3c4b46, skin: 0xe8ac76, accessory: 0xf0d570 },
  { coat: 0x537fa2, hat: 0xf1d98d, pants: 0x425b79, skin: 0xb4775a, accessory: 0xe7ecba },
  { coat: 0xb35c62, hat: 0xd77571, pants: 0x4d6061, skin: 0xd8a274, accessory: 0xfddec3 },
  { coat: 0xf1d572, hat: 0x557c51, pants: 0x617a55, skin: 0xd19062, accessory: 0xf5e9b3 },
  { coat: 0x6b8099, hat: 0xf5f2df, pants: 0x485268, skin: 0xda986b, accessory: 0xf0c654 },
];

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
  const canWalk = world.canWalk ?? (() => true);

  const camera = new THREE.OrthographicCamera(-32, 32, 25, -25, 0.1, 240);
  const poseMatrix = new THREE.Matrix4();
  const transport = new THREE.Quaternion();
  const desiredOrbit = new THREE.Quaternion();
  const lookFrom = new THREE.Vector3();
  const lookDirection = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const aimTarget = new THREE.Vector3();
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
    if (!stop.person) return { ...stop, radial };
    const side = new THREE.Vector3().crossVectors(NORTH, radial).normalize();
    const offset = stops.includes(stop) ? 0.072 : 0.0;
    const residentRadial = radial.clone().multiplyScalar(Math.cos(offset)).addScaledVector(side, Math.sin(offset));
    const actor = makeCharacter({ ...castColors[index % castColors.length], scale: 0.89 });
    const actorForward = localNorth(residentRadial, new THREE.Vector3()).negate();
    scene.add(actor.root);
    return { ...stop, radial, residentRadial, actor, actorForward };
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
    normal.copy(temp).normalize();
    localNorth(normal, forward);
    heading.copy(forward);
  }

  function setJoystick(x, y) {
    if (mode !== 'play' || ferry || !Number.isFinite(x) || !Number.isFinite(y)) return;
    joystick.set(x, y).clampLength(0, 1);
    if (joystick.lengthSq() > 0.01) { arrivalStart = null; guidedWalk = false; }
  }

  function resetView() {
    arrivalStart = null;
    localNorth(normal, forward);
    pitch = PITCH;
    zoom = 1;
  }

  function setTarget(id) {
    const nextTarget = stopLocations.find((stop) => stop.id === id) ?? null;
    if (target !== nextTarget) guidedWalk = false;
    target = nextTarget;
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
    if (Math.acos(clamp(normal.dot(dock.radial), -1, 1)) * RADIUS > FERRY_REACH) return false;
    const voyage = createFerryVoyage(from, to, normal, world.surfaceRadius);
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
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (mode !== 'play' || drag?.id !== event.pointerId) return;
    forward.applyAxisAngle(normal, (event.clientX - drag.x) * 0.008);
    pitch = clamp(pitch + (event.clientY - drag.y) * 0.006, 0.32, 0.98);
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
    zoom = clamp(zoom * Math.exp(-event.deltaY * scale * 0.0012), 0.74, 1.25);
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
      const remaining = Math.acos(clamp(normal.dot(target.radial), -1, 1)) * RADIUS;
      if (remaining < 1.0) {
        guidedWalk = false;
        return 0;
      }
      if (target !== routeTarget || !guideRoute.length) {
        guideRoute = findHarbourRoute(normal, target.radial, canWalk);
        routeTarget = target;
        routeOrigin.copy(normal);
      }
      while (guideRoute.length > 1 && normal.distanceTo(guideRoute[0]) * RADIUS < 0.35) guideRoute.shift();
      tangent.copy(guideRoute[0]).addScaledVector(normal, -normal.dot(guideRoute[0])).normalize();
      sideways.crossVectors(forward, normal).normalize();
      move.set(tangent.dot(sideways), tangent.dot(forward)).normalize();
    }
    const speed = move.length() * (guidedWalk ? 4.6 : running ? RUN_SPEED : WALK_SPEED);
    if (speed < 0.001) return 0;
    sideways.crossVectors(forward, normal).normalize();
    const leavingWater = !canWalk(normal);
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
    const cameraRate = motionOff ? 1 : 1 - Math.exp(-8 * delta);
    playBlend = motionOff ? Number(!intro) : damp(playBlend, Number(!intro), 6.3, delta);
    currentZoom = damp(currentZoom, zoom, 14, delta);
    const arrivalElapsed = arrivalStart === null ? 0 : time - arrivalStart;
    if (arrivalElapsed >= ARRIVAL_SECONDS) arrivalStart = null;
    const scenic = arrivalStart !== null;
    arrivalBlend = motionOff ? Number(scenic) : damp(arrivalBlend, Number(scenic), 5.6, delta);
    ferryBlend = motionOff ? Number(Boolean(ferry)) : damp(ferryBlend, Number(Boolean(ferry)), 4.4, delta);

    if (intro) {
      lookFrom.copy(INTRO_NORMAL).applyAxisAngle(NORTH, motionOff ? 0 : Math.sin(time * 0.19) * 0.045);
      poseMatrix.lookAt(lookFrom, ORIGIN, NORTH).multiply(INTRO_ROLL);
      aimTarget.set(0, 0, 0);
    } else if (scenic) {
      const sweep = motionOff ? 0 : lerp(0.11, -0.11, arrivalElapsed / ARRIVAL_SECONDS);
      lookFrom.copy(HARBOR_NORMAL).applyAxisAngle(NORTH, sweep);
      poseMatrix.lookAt(lookFrom, ORIGIN, NORTH);
      aimTarget.set(0, 0, 0);
    } else {
      lookFrom.copy(normal).multiplyScalar(Math.cos(pitch)).addScaledVector(forward, -Math.sin(pitch));
      poseMatrix.lookAt(lookFrom, ORIGIN, normal);
      aimTarget.copy(normal).multiplyScalar(RADIUS * lerp(0.72, 0.52, ferryBlend));
    }

    desiredOrbit.setFromRotationMatrix(poseMatrix);
    camera.quaternion.slerp(desiredOrbit, cameraRate);
    aim.lerp(aimTarget, cameraRate);
    lookDirection.set(0, 0, 1).applyQuaternion(camera.quaternion);
    camera.position.copy(aim).addScaledVector(lookDirection, 88);

    const aspect = Math.max(0.1, viewport.width / Math.max(1, viewport.height));
    const wide = clamp((viewport.width - 680) / 400, 0, 1) * clamp((aspect - 0.92) / 0.48, 0, 1);
    const introHeight = Math.max(49, 48 / aspect);
    const playHeight = Math.max(34, 30 / aspect) * lerp(1, 1.12, ferryBlend) / currentZoom;
    const scenicHeight = Math.max(48, 44 / aspect);
    const height = lerp(introHeight, lerp(playHeight, scenicHeight, arrivalBlend), playBlend);
    const width = height * aspect;
    const shiftX = width * wide * 0.16 * (1 - playBlend);
    const portraitCenter = clamp(0.128 + (225 + viewport.width * 0.4) / Math.max(1, viewport.height), 0.56, 0.70);
    const introShiftY = viewport.width <= 700 && aspect < 1 ? 0.50 - portraitCenter : 0.045 * (1 - wide);
    const shiftY = height * lerp(introShiftY, 0, playBlend);
    camera.left = -width / 2 - shiftX;
    camera.right = width / 2 - shiftX;
    camera.top = height / 2 - shiftY;
    camera.bottom = -height / 2 - shiftY;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  function updateGuidance() {
    let distance = null;
    let bearing = 0;
    guide.visible = mode === 'play' && !ferry && arrivalStart === null && Boolean(target) && flags.trail !== false;
    if (target && !ferry) {
      const cosine = clamp(normal.dot(target.radial), -1, 1);
      distance = Math.acos(cosine) * RADIUS;
      if (target !== routeTarget || routeOrigin.dot(normal) < GUIDE_REFRESH
        || (guideRoute.length > 1 && guideRoute[0].dot(normal) > GUIDE_CORNER)) {
        guideRoute = findHarbourRoute(normal, target.radial, canWalk);
        routeOrigin.copy(normal);
        routeTarget = target;
      }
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
      projected.copy(radial).multiplyScalar(world.surfaceRadius(radial) + 2.4).project(camera);
      return {
        id,
        x: viewport.left + (projected.x + 1) * viewport.width * 0.5,
        y: viewport.top + (1 - projected.y) * viewport.height * 0.5,
        visible: radial.dot(lookDirection) > 0.04 && Math.abs(projected.x) < 1.06 && Math.abs(projected.y) < 1.06,
        distance: Math.acos(clamp(normal.dot(radial), -1, 1)) * RADIUS,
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
