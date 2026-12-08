import { createFootSupport } from './foot-support.js';
import { createFerryFootSurface } from './ferry-foot-surface.js';
import { createFootSupportDebug } from './foot-support-debug.js';
import { createStreetLife } from './street-life.js';
import { createPierPerformance } from './pier-performance.js';
import { createPierStage } from './pier-stage.js';
import { makeCast, castColors } from "./planet-characters.js";
import * as THREE from 'three';
import { greatCircleLeg, sampleLeg } from './harbour-navigation.js';
import { FERRY_DOCKS, HARBOUR_SITES } from './harbour-sites.js';
import { createFerryVoyage } from './planet-ferry.js';
import { RADIUS, normalAt, stops } from './planet-map.js';
import { OPTIONAL_DISCOVERIES } from './planet-story.js';
import { createPlanetWorld } from './planet-world.js';
import { createStoryDevices } from './scene-devices.js';
import { FOLLOW_ELEVATION, MIN_ELEVATION, MAX_ELEVATION, visibleAboveGlobe, followVerticalOffset } from './planet-camera.js';
import { createFollowSolver } from './follow-camera-solver.js';
import { createFollowTransport } from './camera-follow-motion.js';
import { createCameraObstacles } from './camera-obstacles.js';
import { combineCameraObstacles, createDeviceCameraObstacles } from './device-camera-obstacles.js';
import { createStreetNavigation } from './street-navigation.js';
import { createConversationCamera } from './conversation-camera.js';
import { createInkRenderer } from './ink-renderer.js';
import { splitMotionFrame, wallSlideCandidates, createWalkCycle } from './character-motion.js';
import { MOVEMENT_KEYS, createMovementKeys, createDragGesture } from './character-input.js';
import { createCharacterLocomotion } from './character-locomotion.js';
import { CHARACTER_SCALE, CHARACTER_UNIT, BODY_HEIGHT, BODY_HALF_WIDTH, STEP_HEIGHT, COLLISION_HEIGHT, COLLISION_RADIUS, NAVIGATION_RADIUS, CAMERA_NEAR, CAMERA_CLEARANCE, CAMERA_MIN_DISTANCE, FERRY_CAMERA_ELEVATION, WALK_SPEED, RUN_SPEED, INTERACTION_DISTANCE, RESIDENT_OFFSET } from './character-metrics.js';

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
const GUIDE_REFRESH = Math.cos(1.3 / RADIUS);
const GUIDE_CORNER = Math.cos(0.04 / RADIUS);

function localNorth(normal, out) {
  const axis = Math.abs(normal.y) > 0.99 ? EAST : NORTH;
  return out.copy(axis).addScaledVector(normal, -axis.dot(normal)).normalize();
}

export function createPlanetRuntime({ canvas, onFrame, onReviewFrame, onInteract, onFerryArrival, onError }) {
  const nothing = () => {};
  const noRuntime = {
    setMode: nothing, setPosition: nothing, setJoystick: nothing,
    resetView: nothing, setTarget: nothing, setFlags: nothing, showArrival: nothing, startFerry: () => false, setGuidedWalk: () => false,
    acceptLetter: () => Promise.resolve(false), skipPerformance: nothing, setDialoguePage: nothing, setConversation: nothing, setOutfit: nothing, emote: nothing, jump: nothing, triggerDevice: nothing,
  };
  let renderer, world, inkRenderer;
  const scene = new THREE.Scene();
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.info.autoReset = false;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    world = createPlanetWorld(scene);
    inkRenderer = createInkRenderer(renderer);
  } catch (error) {
    renderer?.dispose();
    onError?.(error);
    return noRuntime;
  }
  const landWalkable = world.canWalk ?? (() => true);
  const groundRadius = world.groundRadius ?? world.surfaceRadius;
  const collisionFloor = radial => Math.max(world.surfaceRadius(radial) + STEP_HEIGHT, groundRadius(radial));

  const camera = new THREE.PerspectiveCamera(20, 1, CAMERA_NEAR, 320);
  const obstacles = createCameraObstacles(scene, { radius: CAMERA_CLEARANCE, minDistance: CAMERA_MIN_DISTANCE });
  const followTransport = createFollowTransport();
  const soloObstacles = createCameraObstacles(scene, { radius: CAMERA_CLEARANCE, minDistance: CAMERA_NEAR, minThickness: .015, minFaceSize: .03, minLength: .25, ignoreInside: false });
  let followSolver = createFollowSolver(soloObstacles);
  const footProbe = new THREE.Vector3();
  let collisionRadius=COLLISION_RADIUS, collisionHeight=COLLISION_HEIGHT;
  function canWalk(radial, radius = collisionRadius) {
    if (!landWalkable(radial)) return false;
    // Step over the existing low pavements; the torso capsule fits the miniature lanes.
    footProbe.copy(radial).multiplyScalar(collisionFloor(radial));
    return obstacles.canOccupy(footProbe, radial, { radius, height: collisionHeight });
  }
  const streets = createStreetNavigation((radial) => canWalk(radial, NAVIGATION_RADIUS));
  const standingProbe = new THREE.Vector3();
  // Static placement needs the complete silhouette clear of small newsstands
  // and railings. Keep the established locomotion/collision model unchanged.
  const standingStreets = createStreetNavigation(radial => canWalk(radial, NAVIGATION_RADIUS)
    && soloObstacles.canOccupy(standingProbe.copy(radial).multiplyScalar(groundRadius(radial)), radial,
      { radius: BODY_HALF_WIDTH, height: BODY_HEIGHT }));
  const poseMatrix = new THREE.Matrix4();
  const transport = new THREE.Quaternion();
  const desiredOrbit = new THREE.Quaternion();
  const lookFrom = new THREE.Vector3();
  const lookDirection = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const aimTarget = new THREE.Vector3();
  const desiredEye = new THREE.Vector3();
  const obstructionDirection = new THREE.Vector3();
  const normal = SPAWN.clone();
  const nextNormal = new THREE.Vector3();
  const forward = localNorth(normal, new THREE.Vector3());
  const viewForward = forward.clone();
  const movementForward = forward.clone();
  const heading = forward.clone();
  const tangent = new THREE.Vector3();
  const routeOrigin = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const sideways = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const temp = new THREE.Vector3();
  const move = new THREE.Vector2();
  const joystick = new THREE.Vector2();
  const keys = createMovementKeys();
  const locomotion = createCharacterLocomotion();
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const makeCharacter = makeCast();
  const hero = makeCharacter({
    coat: 0xf0bd58, hat: 0xc94c43, pants: 0x286b66, skin: 0xdda57b, accessory: 'mail', scale: CHARACTER_SCALE,
  });
  scene.add(hero.root);
  collisionRadius=hero.dimensions.world.halfWidth*.64;
  collisionHeight=hero.dimensions.world.height*.94;
  const legReach = (hero.dimensions.authored.thigh + hero.dimensions.authored.shin) * hero.dimensions.scale;
  const ferryFootSurface = createFerryFootSurface({surfaceRadius:world.surfaceRadius,queryGround:point=>world.sampleGround(point)});
  const footSupport = createFootSupport({legReach,maxAnchorDistance:legReach*.66,resolveSupport:ferryFootSurface.resolve,
    maxPelvisDrop:.035*hero.dimensions.scale,maxPelvisRise:.035*hero.dimensions.scale});
  const footDebug = onReviewFrame ? createFootSupportDebug(scene) : null;
  const pierPerformance = createPierPerformance();
  const previousHeading = new THREE.Vector3();
  let approachBlocked = 0, deviceQuest = null, deviceContactError = null;
  const deviceContact = new THREE.Vector3(), deviceStand = new THREE.Vector3(), deviceFront = new THREE.Vector3();


  const stopLocations = [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES].map((stop, index) => {
    const radial = normalAt(stop.lon, stop.lat);
    const approach = stop.type === 'ferry' ? normalAt(stop.lon, stop.lat + (stop.bank === 'island' ? -3.2 : 3.2)) : radial;
    const walkRadial = streets.nearestWalkable(approach, 3.5) ?? radial;
    if (!stop.person) return { ...stop, radial, walkRadial };
    const side = new THREE.Vector3().crossVectors(NORTH, radial).normalize();
    const offset = stops.includes(stop) ? RESIDENT_OFFSET : 0.0;
    const residentRadial = radial.clone().multiplyScalar(Math.cos(offset)).addScaledVector(side, Math.sin(offset));
    residentRadial.copy(standingStreets.nearestWalkable(residentRadial, 3.0)
      ?? streets.nearestWalkable(residentRadial, 3.0) ?? residentRadial);
    const actor = makeCharacter({ ...castColors[index % castColors.length], scale: 0.89 * CHARACTER_UNIT });
    const actorForward = localNorth(residentRadial, new THREE.Vector3()).negate();
    scene.add(actor.root);
    return { ...stop, radial, walkRadial: residentRadial, residentRadial, actor, actorForward };
  });
  const residents = stopLocations.filter((stop) => stop.actor);
  for (const stop of residents) stop.actor.root.userData.residentId = stop.id;

  const deviceAnchors = {};
  for (const quest of ['pier', 'tram']) {
    const resident = residents.find(stop => stop.id === quest);
    const right = new THREE.Vector3().crossVectors(resident.residentRadial, resident.actorForward).normalize();
    const angle = .56 / RADIUS;
    const beside = resident.residentRadial.clone().multiplyScalar(Math.cos(angle)).addScaledVector(right, Math.sin(angle));
    const walkable = streets.nearestWalkable(beside, .8) ?? beside;
    deviceAnchors[quest] = {
      normal: standingStreets.nearestWalkable(walkable, .8) ?? walkable,
      forward: resident.actorForward.clone(),
    };
  }
  // Add dynamic story props only after the world's static obstacle cache exists.
  const devices = createStoryDevices(scene, { groundRadius, anchors: deviceAnchors });
  for (const device of devices.items) stopLocations.push({
    id: device.id, name: device.label, radial: device.normal,
    walkRadial: device.normal, focus: device.focus, device,
  });
  const cameraWithDevices=combineCameraObstacles(soloObstacles,createDeviceCameraObstacles(devices.items));
  followSolver=createFollowSolver(cameraWithDevices);
  const conversationCamera=createConversationCamera(obstacles,{soloObstacles,dialogueObstacles:cameraWithDevices});
  const deviceCameras=new Map(devices.items.map(item=>[item.id,createConversationCamera(obstacles,{soloObstacles,
    dialogueObstacles:combineCameraObstacles(soloObstacles,createDeviceCameraObstacles(devices.items,item.id))})]));
  const deviceCameraFacing=new THREE.Vector3();
  const zhou = residents.find(stop => stop.id === 'pier');
  const pierStage = createPierStage(scene,{hero,zhou:zhou.actor,performance:pierPerformance});
  const crowd = createStreetLife({scene,makeCharacter,groundRadius,querySurface:point=>world.sampleGround(point),
    canWalk:radial=>canWalk(radial,.105),radius:RADIUS,
    protectedZones:[...residents.map(stop=>({normal:stop.residentRadial,radius:.46})),
      ...devices.items.map(item=>({normal:item.normal,radius:.44}))]});
  const interactiveRoots = [...residents.map(stop => stop.actor.root), ...devices.items.map(device => device.root)];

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
  let boomDistance = 4.2 * CHARACTER_UNIT;
  let followYaw = 0;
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
  let reviewOptions = {shot:'game',ink:true,debug:false,rate:1,crowd:6};
  const setReview = options => {
    if(!onReviewFrame) return;
    reviewOptions = {...reviewOptions,...options};
    inkRenderer.setEnabled(reviewOptions.ink); footDebug?.setVisible(reviewOptions.debug);
  };

  const walkCycle = createWalkCycle({scale:hero.dimensions.scale,walkSpeed:WALK_SPEED,runSpeed:RUN_SPEED,gait:hero.dimensions.gait});
  let drag = null;
  let target = null;
  let orientOnTarget = false;
  let routeTarget = null;
  let lastBlockedRefresh = -Infinity;
  let guideRoute = [];
  let flags = {};
  let guidedWalk = false;
  let blockedSeconds = 0;
  let conversation = null;
  let conversationBlend = 0;
  let talkPose = null;
  let jumpHeight = 0;
  let jumpVelocity = 0;
  let emoji = null;
  let deviceGestureStart = -Infinity;

  poseMatrix.lookAt(INTRO_NORMAL, ORIGIN, NORTH).multiply(INTRO_ROLL);
  camera.quaternion.setFromRotationMatrix(poseMatrix);

  function resize() {
    viewport = canvas.getBoundingClientRect();
    renderer.setPixelRatio(onReviewFrame ? 1 : Math.min(devicePixelRatio || 1, viewport.width < 760 ? 1.45 : 1.75));
    renderer.setSize(Math.max(1, viewport.width), Math.max(1, viewport.height), false);
    inkRenderer.setSize();
  }

  function place(object, radial, facing, height = 0) {
    object.position.copy(radial).multiplyScalar(groundRadius(radial) + height);
    sideways.crossVectors(radial, facing).normalize();
    poseMatrix.makeBasis(sideways, radial, facing);
    object.quaternion.setFromRotationMatrix(poseMatrix);
  }

  function releaseDrag() {
    if (!drag) return;
    const id = drag.id;
    drag = null;
    joystick.set(0, 0);
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }

  function clearInput() {
    keys.clear();
    locomotion.reset();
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
    footSupport.reset(); pierPerformance.cancel();
    followTransport.reset();
    followYaw = 0;
    ferry = null;
    conversation = null;
    conversationBlend = 0;
    guidedWalk = false;
    routeTarget = null;
    temp.normalize();
    normal.copy(standingStreets.nearestWalkable(temp, 5) ?? streets.nearestWalkable(temp, 5) ?? temp);
    // Enter the street facing the next delivery, so the starting camera looks
    // along the waterfront instead of being forced above the tower behind it.
    forward.crossVectors(NORTH, normal).normalize();
    if (forward.lengthSq() < 0.01) localNorth(normal, forward);
    heading.copy(forward);
    viewForward.copy(forward);
    movementForward.copy(forward);
    jumpHeight = jumpVelocity = 0;
    locomotion.reset();
    walkCycle.reset();
    orientOnTarget = true;
    faceNextDelivery();
  }

  function captureMovementHeading() {
    movementForward.copy(conversationBlend > .01 || playBlend < .995 ? forward : viewForward);
  }

  function setJoystick(x, y) {
    if (mode !== 'play' || ferry || !Number.isFinite(x) || !Number.isFinite(y)) return;
    if (joystick.lengthSq() === 0 && (x || y) && !keys.active) captureMovementHeading();
    joystick.set(x, y).clampLength(0, 1);
    if (joystick.lengthSq() > 0) { arrivalStart = null; guidedWalk = false; }
  }

  function resetView() {
    arrivalStart = null;
    forward.copy(heading);
    pitch = PITCH;
    zoom = 1;
    followYaw = 0;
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
      viewForward.copy(forward);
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
    flags = { ...flags, ...nextFlags };
    devices.setState(flags.deviceProgress);
    pierPerformance.sync({run:flags.storyRun,completed:flags.completed,accepted:flags.questStep > 0 || ['active','ready','complete'].includes(flags.deviceProgress?.pier?.phase)});
  }

  function setConversation(id) {
    const previous = conversation?.id;
    conversation = id === 'hero' ? { id: 'hero' } : stopLocations.find(stop => stop.id === id && (stop.actor || stop.device)) ?? null;
    if (conversation?.id !== previous) {
      approachBlocked=0;
      if(previous==='pier') pierPerformance.cancel();
      if(conversation?.id==='pier' && flags.questStep===0) pierPerformance.begin();
    }
    if (conversation) clearInput();
  }
  function setDialoguePage(id,page) { if(id==='pier') pierPerformance.setPage(page); }
  function acceptLetter() { return pierPerformance.accept(); }
  function skipPerformance() { return pierPerformance.skip(); }
  function triggerDevice(quest, event) {
    devices.trigger(quest, event);
    if ((quest === 'pier' && ['tune', 'receive'].includes(event)) || (quest === 'tram' && event === 'strike')) {
      deviceGestureStart = time; deviceQuest=quest;
    }
  }

  function setOutfit(parts) { hero.setOutfit?.(parts); }
  function emote(symbol = '👋') { emoji = { symbol: String(symbol).slice(0, 8), started: time }; }
  function jump() {
    if (mode !== 'play' || ferry || conversation || jumpHeight > .005) return;
    jumpVelocity = 4.4 * CHARACTER_UNIT;
  }

  function tapWorld(event) {
    pointerNdc.set((event.clientX - viewport.left) / viewport.width * 2 - 1, 1 - (event.clientY - viewport.top) / viewport.height * 2);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(interactiveRoots, true);
    for (const hit of hits) {
      let object = hit.object;
      let visibleObject = true;
      while (object && !object.userData.residentId && !object.userData.deviceId) {
        visibleObject &&= object.visible;
        object = object.parent;
      }
      if (!visibleObject || !object?.visible) continue;
      const stop = stopLocations.find(item => item.id === (object.userData.residentId ?? object.userData.deviceId));
      const visible = soloObstacles.constrainSightline(camera.position, raycaster.ray.direction, hit.distance) >= hit.distance - .025;
      if (visible && stop && Math.acos(clamp(normal.dot(stop.residentRadial ?? stop.radial), -1, 1)) * RADIUS <= INTERACTION_DISTANCE) {
        onInteract?.(stop.id);
        return;
      }
      break;
    }
    jump();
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
    const voyage = createFerryVoyage(from, to, normal, groundRadius, { fromLand: dock.walkRadial, toLand: destinationDock.walkRadial });
    ferry = { voyage, fromId, toId: to.id, progress: 0 };
    clearInput();
    return true;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('blur', () => { clearInput(); lastTime = undefined; });
  document.addEventListener('visibilitychange', () => {
    lastTime = undefined;
    if (document.hidden) clearInput();
  });
  window.addEventListener('keydown', (event) => {
    if (mode !== 'play' || event.ctrlKey || event.altKey || event.metaKey) return;
    const element = event.target;
    if (element instanceof HTMLElement && (element.isContentEditable || element.matches('input, textarea, select'))) return;
    const code = event.code;
    if (!ferry && (code === 'ShiftLeft' || code === 'ShiftRight')) keys.press(code);
    if (MOVEMENT_KEYS.has(code)) {
      event.preventDefault();
      if (ferry) return;
      arrivalStart = null;
      guidedWalk = false;
      const pressed = keys.press(code, { pointerActive: Boolean(drag && !drag.orbit) || joystick.lengthSq() > 0 });
      if (pressed.started) captureMovementHeading();
      if (element !== canvas) canvas.focus({ preventScroll: true });
    }
    const spaceOnButton = code === 'Space' && element instanceof HTMLElement && element.closest('button, a, [role="button"]');
    if (code === 'Space' && !spaceOnButton) {
      event.preventDefault();
      if (!event.repeat) jump();
    }
    if (code === 'KeyE') {
      event.preventDefault();
      if (ferry) return;
      if (arrivalStart !== null) arrivalStart = null;
      else if (!event.repeat) onInteract?.();
    }
  });
  window.addEventListener('keyup', (event) => { keys.release(event.code); });

  canvas.addEventListener('pointerdown', (event) => {
    if (mode !== 'play' || drag || ![0, 2].includes(event.button)) return;
    arrivalStart = null;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    const orbit = event.button === 2;
    if (!orbit && !keys.active && joystick.lengthSq() === 0) captureMovementHeading();
    if (orbit) { forward.copy(viewForward); followYaw = 0; lastOrbitTime = time; }
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY,
      started: event.timeStamp, gesture: createDragGesture(event.clientX, event.clientY), orbit };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (mode !== 'play' || drag?.id !== event.pointerId) return;
    if (drag.orbit) {
      forward.applyAxisAngle(normal, (event.clientX - drag.x) * 0.005);
      pitch = clamp(pitch + (event.clientY - drag.y) * 0.004, MIN_ELEVATION, MAX_ELEVATION);
      lastOrbitTime = time;
    } else {
      guidedWalk = false;
      const input = drag.gesture.update(event.clientX, event.clientY);
      joystick.set(input.x, input.y);
    }
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(eventName, (event) => {
      if (drag?.id !== event.pointerId) return;
      if (eventName === 'pointerup' && !drag.orbit) drag.gesture.update(event.clientX, event.clientY);
      const tapped = eventName === 'pointerup' && !drag.orbit && drag.gesture.canTap(event.timeStamp - drag.started);
      releaseDrag();
      if (tapped) tapWorld(event);
    });
  }
  canvas.addEventListener('contextmenu', event => event.preventDefault());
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
    viewForward.applyQuaternion(transport).normalize();
    movementForward.applyQuaternion(transport).normalize();
    heading.applyQuaternion(transport);
    locomotion.transport(transport);
    // Walking has already turned before collision resolution. Ferry poses keep
    // their own facing blend without applying a second turn to a walking step.
    if (facing) {
      const turn = Math.atan2(temp.crossVectors(heading, facing).dot(normal), heading.dot(facing));
      heading.applyAxisAngle(normal, turn * (1 - Math.exp(-16 * delta))).normalize();
    }
  }

  function walkAlong(course, speed, delta, leavingWater) {
    direction.copy(course).normalize();
    const arc = speed * delta / RADIUS;
    const cosine = Math.cos(arc);
    const sine = Math.sin(arc);
    nextNormal.copy(normal).multiplyScalar(cosine).addScaledVector(direction, sine).normalize();
    if (!canWalk(nextNormal) && !leavingWater) return false;
    if (jumpHeight > .01) {
      footProbe.copy(nextNormal).multiplyScalar(collisionFloor(nextNormal) + jumpHeight);
      if (!obstacles.canOccupy(footProbe, nextNormal, { radius: collisionRadius, height: collisionHeight })) return false;
    }
    tangent.copy(direction).multiplyScalar(cosine).addScaledVector(normal, -sine);
    moveOnSphere(nextNormal, null, delta);
    locomotion.accept(tangent, speed);
    return true;
  }

  function updateWalking(delta) {
    const input = keys.read();
    move.set(input.x + joystick.x, input.y - joystick.y).clampLength(0, 1);
    if (guidedWalk && target) {
      const remaining = Math.acos(clamp(normal.dot(target.walkRadial), -1, 1)) * RADIUS;
      if (remaining < 0.5) {
        locomotion.stop();
        guidedWalk = false;
        return 0;
      }
      if (target !== routeTarget || !guideRoute.length) {
        guideRoute = streets.findRoute(normal, target.walkRadial);
        routeTarget = target;
        routeOrigin.copy(normal);
      }
      if (!guideRoute.length) { guidedWalk = false; locomotion.stop(); return 0; }
      while (guideRoute.length > 1 && normal.distanceTo(guideRoute[0]) * RADIUS < 0.04) guideRoute.shift();
      tangent.copy(guideRoute[0]).addScaledVector(normal, -normal.dot(guideRoute[0])).normalize();
      sideways.crossVectors(movementForward, normal).normalize();
      move.set(tangent.dot(sideways), tangent.dot(movementForward)).normalize();
    }
    const requestedSpeed = move.length() * (input.running && !guidedWalk ? RUN_SPEED : WALK_SPEED);
    sideways.crossVectors(movementForward, normal).normalize();
    direction.copy(movementForward).multiplyScalar(move.y).addScaledVector(sideways, move.x);
    let speed = locomotion.advance({ input: direction, normal, heading, targetSpeed: requestedSpeed, delta });
    if (guidedWalk && delta > 0) speed = Math.min(speed, Math.acos(clamp(normal.dot(guideRoute[0]), -1, 1)) * RADIUS / delta);
    if (speed < 0.005) return 0;
    const leavingWater = !landWalkable(normal);
    if (walkAlong(locomotion.direction, speed, delta, leavingWater)) { blockedSeconds = 0; return speed; }
    if (guidedWalk) {
      blockedSeconds += delta;
      if (blockedSeconds > 1.2) guidedWalk = false;
    }
    if (target && time - lastBlockedRefresh >= 0.13) {
      routeTarget = null;
      lastBlockedRefresh = time;
    }
    const slideX = locomotion.direction.dot(sideways), slideY = locomotion.direction.dot(movementForward);
    if (Math.abs(slideX) > 1e-6 && Math.abs(slideY) > 1e-6) {
      for (const slide of wallSlideCandidates(slideX, slideY, speed)) {
        direction.copy(movementForward).multiplyScalar(slide.y).addScaledVector(sideways, slide.x);
        if (walkAlong(direction, slide.speed, delta, false)) return slide.speed;
      }
    }
    locomotion.stop();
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
      if (jumpVelocity !== 0 || jumpHeight > 0) {
        const candidate = Math.max(0, jumpHeight + jumpVelocity * delta - 6 * CHARACTER_UNIT * delta * delta);
        footProbe.copy(normal).multiplyScalar(collisionFloor(normal) + candidate);
        if (obstacles.canOccupy(footProbe, normal, { radius: collisionRadius, height: collisionHeight })) jumpHeight = candidate;
        else if (jumpVelocity > 0) jumpVelocity = 0;
        jumpVelocity -= 12 * CHARACTER_UNIT * delta;
        if (jumpHeight <= 0) jumpHeight = jumpVelocity = 0;
      }
      lift += jumpHeight;
    }

    // Conversation approaches use the same spherical displacement/collision path.
    // No root teleport is used to make hand contact look correct.
    const transferring = pierPerformance.snapshot.pending;
    let contactReady = true;
    if(conversation?.actor || conversation?.device) {
      let focusNormal=conversation.residentRadial ?? conversation.radial;
      if(conversation.device?.contact) {
        conversation.device.root.updateMatrixWorld(true);
        conversation.device.contact.getWorldPosition(deviceContact);
        deviceFront.set(0,0,1).applyQuaternion(conversation.device.root.quaternion);
        deviceStand.copy(deviceContact).addScaledVector(deviceFront,.12).normalize();
        focusNormal=deviceStand;
      }
      const distance=Math.acos(clamp(normal.dot(focusNormal),-1,1))*RADIUS;
      tangent.copy(focusNormal).addScaledVector(normal,-normal.dot(focusNormal)).normalize();
      const faceDirection=conversation.device ? deviceContact.clone().normalize().addScaledVector(normal,-deviceContact.clone().normalize().dot(normal)).normalize() : tangent;
      const turn=Math.atan2(temp.crossVectors(heading,faceDirection).dot(normal),heading.dot(faceDirection));
      heading.applyAxisAngle(normal,clamp(turn,-2.6*delta,2.6*delta)).normalize();
      const desired=conversation.device?.contact ? .008 : .32;
      if((transferring || conversation.device) && distance>desired+.015) {
        contactReady=false;
        const approachSpeed=Math.min(.55,(distance-desired)/Math.max(delta,.001));
        speed=walkAlong(tangent,approachSpeed,delta) ? approachSpeed : 0;
        approachBlocked=speed>0?0:approachBlocked+delta;
        if(approachBlocked>3 && transferring) pierPerformance.cancel();
      }
    }
    pierPerformance.update(delta,contactReady);
    const angularSpeed=previousHeading.lengthSq() ? previousHeading.angleTo(heading)/Math.max(delta,.001) : 0;
    previousHeading.copy(heading);
    place(hero.root,normal,heading,lift);
    hero.setExpression({time,lookYaw:0,lookPitch:0,read:0,smile:.12});
    hero.setPerformance({kind:conversation?'listen':'idle',time,weight:1});
    for(const [index,stop] of residents.entries()) {
      const radial=stop.residentRadial;
      const distance=Math.acos(clamp(radial.dot(normal),-1,1))*RADIUS;
      const attentive=conversation?.id===stop.id || distance<1.7;
      if(attentive) {
        const toward=tangent.copy(normal).addScaledVector(radial,-normal.dot(radial));
        if(toward.lengthSq()>1e-7) stop.actorForward.lerp(toward.normalize(),1-Math.exp(-2.8*delta)).normalize();
      }
      place(stop.actor.root,radial,stop.actorForward);
      stop.actor.setExpression({time:time+index*.73,lookPitch:0,lookYaw:attentive?0:Math.sin(time*.27+index)*.12,read:0,smile:attentive?.2:0});
      stop.actor.setPerformance({kind:attentive?'listen':'idle',time:time+index,weight:1});
    }
    pierStage.prepare(time,contactReady);
    if(conversation?.device && contactReady) {
      conversation.device.root.updateMatrixWorld(true);
      const contact=conversation.device.contact.getWorldPosition(new THREE.Vector3());
      hero.setPerformance({kind:'operate',time,weight:1,
        handTargets:{right:contact}});
    }
    ferryFootSurface.update(ferry?.voyage);
    const gaitAngularSpeed=ferryFootSurface.active?0:angularSpeed;
    const actorActive=mode==='play'||speed>0||Boolean(conversation)&&gaitAngularSpeed>.45;
    const phase=walkCycle.advance(speed,delta,{active:actorActive,grounded:jumpHeight<=.005,
      reducedMotion:motionOff,angularSpeed:gaitAngularSpeed,interacting:Boolean(conversation)&&speed<.01});
    hero.pose(phase,0,0,{phase:walkCycle.phase,strength:walkCycle.strength*(motionOff?.28/.59:1),run:walkCycle.run});
    hero.root.updateMatrixWorld(true);
    const supports=footSupport.update({feet:hero.getFootContacts(),normal,heading,phase:walkCycle.phase,
      strength:walkCycle.strength,run:walkCycle.run,speed,delta,angularSpeed:gaitAngularSpeed,grounded:jumpHeight<=.005,
      active:actorActive,interacting:Boolean(conversation)&&speed<.01,querySurface:ferryFootSurface.query,canReach:hero.canReachFootTarget});
    hero.applyFootSupport(conversation ? {...supports,pelvisOffset:0} : supports);footSupport.measure(hero.getFootContacts());
    deviceContactError=conversation?.device && contactReady ? hero.handAnchors.right.getWorldPosition(new THREE.Vector3()).distanceTo(conversation.device.contact.getWorldPosition(new THREE.Vector3())) : null;
    if(reviewOptions.debug) footDebug?.update(footSupport.snapshot());
    for(const [index,stop] of residents.entries()) {
      stop.actor.pose(0,motionOff?0:Math.sin(time*1.3+index*1.7)*.025);
    }
    pierStage.update();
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
    followTransport.update({position:hero.root.position, normal, focus:aim, rotation:camera.quaternion,
      enabled:mode === 'play' && !intro && !scenic && !conversation && !ferry
        && playBlend > .995 && arrivalBlend < .005 && conversationBlend < .005 && ferryBlend < .005});

    // A held gesture keeps its transported movement basis while the low camera
    // follows the courier into the turn. Releasing the whole chord permits a
    // new gesture; Shift and intermediate key releases never rebase movement.
    if (mode === 'play' && !intro && !scenic && !drag?.orbit && time - lastOrbitTime > 1.2 && (guidedWalk || ferry || !motionOff)) {
      const turn = Math.atan2(temp.crossVectors(forward, heading).dot(normal), forward.dot(heading));
      const step = clamp(turn * (1 - Math.exp(-2.4 * delta)), -0.65 * delta, 0.65 * delta);
      forward.applyAxisAngle(normal, step).normalize();
    }

    const aspect = Math.max(0.1, viewport.width / Math.max(1, viewport.height));
    const elevation = lerp(pitch, Math.max(pitch, FERRY_CAMERA_ELEVATION), ferryBlend);
    const follow = followSolver.solve({ position: hero.root.position, normal, forward, aspect, zoom: currentZoom, elevation, ferry: ferryBlend, preferredYaw: followYaw, delta, immediate:motionOff, manualOrbit: Boolean(drag?.orbit) || time - lastOrbitTime < 1.2 });
    followYaw = follow.yaw;
    const safeDistance = follow.distance;
    // Pull in immediately at an obstruction and ease back out once it clears.
    boomDistance = safeDistance < boomDistance || motionOff ? safeDistance : damp(boomDistance, safeDistance, 3.5, delta);
    // A recovered clear view must fit the courier even on its first frame.
    if (follow.clear) boomDistance = clamp(boomDistance, follow.minDistance, safeDistance);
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
    // Zooming a little closer must not silently turn smooth follow into a cut.
    // The obstruction check below still adopts a clear pose when necessary.
    camera.quaternion.slerp(desiredOrbit, cameraRate);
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
    const minimumRadius = groundRadius(temp) + 0.14;
    if (desiredEye.length() < minimumRadius) desiredEye.copy(temp).multiplyScalar(minimumRadius);
    camera.position.copy(desiredEye);
    if (playBlend > 0.995 && arrivalBlend < 0.005) {
      obstructionDirection.subVectors(camera.position, follow.focus);
      const actualDistance = obstructionDirection.length();
      obstructionDirection.normalize();
      const clearDistance = soloObstacles.constrainDistance(follow.focus, obstructionDirection, actualDistance);
      if (follow.clear && (clearDistance < follow.minDistance || !followSolver.isBodyVisible(camera.position, hero.root.position, normal))) {
        // The lagging orbit can still be behind the obstruction we moved around.
        // Adopt the clear pose while retaining the courier's full silhouette.
        camera.position.copy(follow.eye);
        camera.quaternion.copy(follow.rotation);
        aim.copy(follow.focus);
      } else if (clearDistance < actualDistance) camera.position.copy(follow.focus).addScaledVector(obstructionDirection, clearDistance);
    }

    conversationBlend = motionOff ? Number(Boolean(conversation)) : damp(conversationBlend, Number(Boolean(conversation)), 7, delta);
    if (conversation) {
      const device=conversation.device;
      if(device) deviceCameraFacing.set(0,0,1).applyQuaternion(device.root.quaternion);
      talkPose=(device?deviceCameras.get(device.id):conversationCamera).sample({hero:hero.root.position,
        other:conversation.actor?.root.position??device?.root.position,normal,heading,aspect,
        preferredFacing:device?deviceCameraFacing:null});
    }
    if (talkPose && conversationBlend > .001) {
      camera.position.lerp(talkPose.eye, conversationBlend);
      camera.quaternion.slerp(talkPose.rotation, conversationBlend);
      targetFov = lerp(targetFov, talkPose.fov, conversationBlend);
    }
    camera.fov = motionOff ? targetFov : damp(camera.fov, targetFov, 6.3, delta);
    camera.aspect = aspect;
    const streetOffset = viewport.width * .11 * wide * playBlend * (1 - arrivalBlend) * (1 - conversationBlend);
    const framingZoom = Math.max(currentZoom, 4.2 * CHARACTER_UNIT / Math.max(boomDistance, CAMERA_NEAR));
    const verticalOffset = followVerticalOffset({wide, zoom:framingZoom, ferry:ferryBlend}) * playBlend * (1 - arrivalBlend) * (1 - conversationBlend);
    const deviceOffset = conversation?.device && viewport.width > 600 ? viewport.width * .12 * conversationBlend : 0;
    camera.setViewOffset(viewport.width, viewport.height, streetOffset + deviceOffset, viewport.height * (verticalOffset + .10 * conversationBlend), viewport.width, viewport.height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    // Keyboard, joystick and compass use the rendered view, including a lateral
    // obstruction detour, while the user's orbit heading stays independent.
    viewForward.set(0, 0, -1).applyQuaternion(camera.quaternion);
    viewForward.addScaledVector(normal, -viewForward.dot(normal));
    if (viewForward.lengthSq() < 1e-8) viewForward.copy(forward);
    else viewForward.normalize();
  }

  function updateGuidance() {
    let distance = null;
    let bearing = 0;
    guide.visible = mode === 'play' && !ferry && arrivalStart === null && Boolean(target) && flags.trail !== false;
    if (target && !ferry) {
      const cosine = clamp(normal.dot(target.walkRadial), -1, 1);
      distance = Math.acos(cosine) * RADIUS;
      if (!guide.visible && !guidedWalk) return { distance, bearing };
      if (target !== routeTarget || (!guidedWalk && routeOrigin.dot(normal) < GUIDE_REFRESH)
        || (guideRoute.length > 1 && guideRoute[0].dot(normal) > GUIDE_CORNER)) {
        guideRoute = streets.findRoute(normal, target.walkRadial);
        routeOrigin.copy(normal);
        routeTarget = target;
      }
      if (!guideRoute.length) { guide.visible = false; return { distance, bearing }; }
      const firstLeg = greatCircleLeg(normal, guideRoute[0]);
      tangent.copy(firstLeg.angle > 1e-5 ? firstLeg.direction : viewForward);
      sideways.crossVectors(viewForward, normal).normalize();
      bearing = Math.atan2(tangent.dot(sideways), tangent.dot(viewForward));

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
          marker.visible = walkable && (!onLastLeg || arc < previousAngle + leg.angle - 1.9 * CHARACTER_UNIT / RADIUS);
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
      if (stop.focus) temp.copy(stop.focus);
      else temp.copy(markerNormal).multiplyScalar(groundRadius(markerNormal) + 2.4 * CHARACTER_UNIT);
      const aboveHorizon = visibleAboveGlobe(camera.position, temp, RADIUS + 0.08);
      projected.copy(temp).project(camera);
      return {
        id,
        x: viewport.left + (projected.x + 1) * viewport.width * 0.5,
        y: viewport.top + (1 - projected.y) * viewport.height * 0.5,
        visible: aboveHorizon && projected.z >= -1 && projected.z <= 1 && Math.abs(projected.x) < 1.02 && Math.abs(projected.y) < 1.02,
        distance: Math.acos(clamp(normal.dot(stop.residentRadial ?? stop.walkRadial), -1, 1)) * RADIUS,
      };
    });
  }

  function frameHero() {
    temp.copy(hero.root.position).addScaledVector(normal, 2.35 * CHARACTER_UNIT);
    projected.copy(temp).project(camera);
    return { x: viewport.left + (projected.x + 1) * viewport.width * .5, y: viewport.top + (1 - projected.y) * viewport.height * .5, visible: projected.z > -1 && projected.z < 1 && Math.abs(projected.x) < 1 && Math.abs(projected.y) < 1 };
  }

  resize();
  renderer.setAnimationLoop((timestamp) => {
    const timing = splitMotionFrame(lastTime === undefined ? 0 : (timestamp - lastTime) / 1000 * (onReviewFrame ? reviewOptions.rate : 1));
    const delta = timing.elapsed;
    lastTime = timestamp;
    time += delta;
    try {
      const motionOff = reducedMotion.matches || flags.motion === false;
      // Keep one zero-time placement on the opening frame, then advance
      // movement/collision in short steps even when a rendered frame is slow.
      for (let step = 0; step < Math.max(1, timing.steps); step++) updatePlayer(timing.stepDelta, motionOff);
      devices.update(delta, { motion: !motionOff });
      crowd.update(delta,{playerNormal:normal,camera,active:mode==='play',motion:!motionOff,count:onReviewFrame?reviewOptions.crowd:6,
        portrait:conversation?.id==='hero'});
      updateCamera(delta, motionOff);
      if (onReviewFrame && reviewOptions.shot !== 'game') {
        const front=heading.clone(), right=new THREE.Vector3().crossVectors(normal,front).normalize();
        const close=reviewOptions.shot==='feet';
        const focus=hero.root.position.clone().addScaledVector(normal,close?.12:.36);
        const axis=reviewOptions.shot==='side'||close?right:front.multiplyScalar(reviewOptions.shot==='back'?-1:1);
        if(reviewOptions.shot==='back') axis.addScaledVector(right,.55).normalize();
        camera.position.copy(focus).addScaledVector(axis,close?.62:1.34).addScaledVector(normal,.055);
        camera.up.copy(normal);camera.lookAt(focus);camera.fov=40;camera.clearViewOffset();camera.updateProjectionMatrix();
      }
      const guidance = updateGuidance();
      world.animate(time, {
        ...flags, motion: !motionOff, ferryArrival, ferryRide: ferry?.voyage.boat ?? null,
        actorPosition: hero.root.position, actorNormal: normal, playing: mode === 'play',
      });
      renderer.info.reset();
      inkRenderer.render(scene, camera);
      if (emoji && time - emoji.started > 2.8) emoji = null;
      onFrame?.({
        delta,
        position: (ferry?.voyage.departure ?? normal).toArray(),
        waypoints: frameWaypoints(),
        arrival: arrivalStart !== null,
        guidedWalk,
        heroScreen: frameHero(),
        emote: emoji ? { symbol: emoji.symbol, progress: (time - emoji.started) / 2.8 } : null,
        pointerControl: drag && !drag.orbit && drag.gesture.dragging ? { x: drag.startX, y: drag.startY, dx: joystick.x * 42, dy: joystick.y * 42 } : null,
        ferry: ferry ? { fromId: ferry.fromId, toId: ferry.toId, progress: ferry.progress } : null,
        ...guidance,
      });
      onReviewFrame?.({
        position: normal.toArray(), heading: heading.toArray(), worldTime: time, mode,
        viewport: { width: viewport.width, height: viewport.height, deviceDpr: devicePixelRatio,
          renderDpr: renderer.getPixelRatio(), drawingWidth: canvas.width, drawingHeight: canvas.height },
        camera: { eye: camera.position.toArray(), quaternion: camera.quaternion.toArray(),
          fov: camera.fov, aspect: camera.aspect, near: camera.near, view: camera.view },
        reducedMotion: motionOff, footSupport:footSupport.snapshot(), performance:{...pierStage.snapshot(),deviceContactError},
        crowd:crowd.snapshot(), animationState:walkCycle.state, animation:{state:walkCycle.state,phase:walkCycle.phase,strength:walkCycle.strength},
        render:{calls:renderer.info.render.calls,triangles:renderer.info.render.triangles},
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

  return { setMode, setPosition, setJoystick, resetView, setTarget, setFlags, showArrival, startFerry, setGuidedWalk, setConversation, setOutfit, emote, jump, triggerDevice, setReview, setDialoguePage, acceptLetter, skipPerformance };
}
