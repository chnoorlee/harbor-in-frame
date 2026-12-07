import * as THREE from 'three';
import { canWalk, createWorld, groundHeight } from './world.js';

const { clamp, damp } = THREE.MathUtils;
const DEFAULT_YAW = Math.atan2(38, 54);
const DEFAULT_PITCH = 0.58;
const SPAWN = { x: 5, z: 15 };
const WALK_SPEED = 7.5;
const RUN_SPEED = 12.2;
const MOVEMENT_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft',
  'ArrowDown', 'ArrowRight',
]);

function makePhotographer() {
  const root = new THREE.Group();
  const model = new THREE.Group();
  root.add(model);

  const fabric = new Map();
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const round = new THREE.SphereGeometry(1, 12, 8);
  const brim = new THREE.CylinderGeometry(1, 1, 1, 14);

  function piece(parent, geometry, color, dimensions, position) {
    if (!fabric.has(color)) fabric.set(color, new THREE.MeshLambertMaterial({ color }));
    const mesh = new THREE.Mesh(geometry, fabric.get(color));
    mesh.scale.set(...dimensions);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  const amber = 0xfac256;
  const coral = 0xd94d3b;
  const ink = 0x263c3d;
  const skin = 0xd58f63;
  const teal = 0x31756c;
  const cream = 0xffecd0;

  piece(model, round, amber, [0.40, 0.48, 0.26], [0, 1.18, 0]);
  piece(model, round, skin, [0.30, 0.31, 0.28], [0, 1.77, 0.02]);
  piece(model, round, coral, [0.35, 0.22, 0.31], [0, 1.94, 0.01]);
  piece(model, brim, coral, [0.31, 0.055, 0.25], [0, 1.87, 0.20]);
  piece(model, round, cream, [0.065, 0.055, 0.035], [0, 1.99, 0.296]);
  piece(model, cube, teal, [0.51, 0.34, 0.37], [0, 0.83, 0]);
  piece(model, round, coral, [0.26, 0.31, 0.14], [0, 1.20, -0.255]);
  piece(model, cube, cream, [0.23, 0.055, 0.035], [0, 1.20, -0.389]);

  for (const side of [-1, 1]) {
    piece(model, round, skin, [0.075, 0.105, 0.065], [side * 0.278, 1.74, 0.035]);
    piece(model, round, ink, [0.024, 0.031, 0.019], [side * 0.102, 1.78, 0.274]);
  }

  const strap = piece(model, cube, ink, [0.072, 0.54, 0.052], [0.032, 1.30, 0.255]);
  strap.rotation.z = -0.48;
  piece(model, cube, ink, [0.31, 0.22, 0.16], [0.07, 1.05, 0.29]);
  piece(model, round, cream, [0.076, 0.076, 0.059], [0.07, 1.05, 0.38]);

  const legs = [];
  const arms = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.158, 0.79, 0);
    model.add(leg);
    piece(leg, round, teal, [0.13, 0.30, 0.135], [0, -0.31, 0]);
    piece(leg, round, ink, [0.14, 0.10, 0.22], [0, -0.67, 0.074]);
    legs.push(leg);

    const arm = new THREE.Group();
    arm.position.set(side * 0.36, 1.42, 0);
    arm.rotation.z = side * 0.13;
    model.add(arm);
    piece(arm, round, amber, [0.126, 0.238, 0.126], [0, -0.17, 0]);
    piece(arm, round, skin, [0.105, 0.17, 0.115], [0, -0.42, 0.055]);
    arms.push(arm);
  }

  // A soft contact shadow keeps the tiny model readable with or without shadow maps.
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.54, 24),
    new THREE.MeshBasicMaterial({ color: 0x193634, transparent: true, opacity: 0.21, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.y = 0.76;
  shadow.position.y = 0.032;
  root.add(shadow);

  let phase = 0;
  let strength = 0;
  return {
    root,
    model,
    update(delta, speed, reducedMotion) {
      strength = damp(strength, clamp(speed / WALK_SPEED, 0, 1), 16, delta);
      phase += delta * (speed > WALK_SPEED ? 15 : 10);
      const step = Math.sin(phase) * strength * (reducedMotion ? 0.30 : 0.60);
      model.position.y = Math.abs(step) * 0.18;
      legs[0].rotation.x = step;
      legs[1].rotation.x = -step;
      arms[0].rotation.x = -step * 0.72;
      arms[1].rotation.x = step * 0.72;
    },
  };
}

export function createRuntime({ canvas, onFrame, onInteract, onError }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (error) {
    onError?.(error);
    const noop = () => {};
    return { setMode: noop, setJoystick: noop, setPlayer: noop, resetView: noop, resize: noop, capture: () => null };
  }

  const scene = new THREE.Scene();
  const world = createWorld(scene);
  const camera = new THREE.OrthographicCamera(-70, 70, 45, -45, 0.1, 500);
  const photoCamera = new THREE.OrthographicCamera(-12, 12, 7.5, -7.5, 0.1, 500);
  const photographer = makePhotographer();
  scene.add(photographer.root);
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const keys = new Set();
  const joystick = new THREE.Vector2();
  const move = new THREE.Vector2();
  const cameraTarget = new THREE.Vector3(0, 3.5, 0);
  const projected = new THREE.Vector3();
  let viewport = canvas.getBoundingClientRect();
  let mode = 'intro';
  let introView = true;
  let yaw = DEFAULT_YAW;
  let pitch = DEFAULT_PITCH;
  let zoom = 1;
  let currentYaw = DEFAULT_YAW;
  let currentPitch = DEFAULT_PITCH;
  let currentZoom = 1;
  let playBlend = 0;
  let time = 0;
  let lastTime;
  let drag = null;
  let heading = -Math.PI * 0.32;

  function resize() {
    viewport = canvas.getBoundingClientRect();
    renderer.shadowMap.enabled = viewport.width >= 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, viewport.width < 760 ? 1.5 : 1.75));
    renderer.setSize(Math.max(1, viewport.width), Math.max(1, viewport.height), false);
  }

  function releaseDrag() {
    if (!drag) return;
    const pointerId = drag.id;
    drag = null;
    if (canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
  }

  function clearInput() {
    keys.clear();
    joystick.set(0, 0);
    releaseDrag();
  }

  function setMode(nextMode) {
    if (nextMode === mode) return;
    mode = nextMode;
    if (nextMode !== 'paused') introView = nextMode === 'intro';
    clearInput();
  }

  function setJoystick(x, y) {
    if (mode !== 'play' || !Number.isFinite(x) || !Number.isFinite(y)) return;
    joystick.set(x, y).clampLength(0, 1);
  }

  function setPlayer(x, z) {
    if (!Number.isFinite(x) || !Number.isFinite(z) || !canWalk(x, z)) return;
    photographer.root.position.set(x, groundHeight(x, z), z);
  }

  function resetView() {
    yaw = currentYaw + Math.atan2(Math.sin(DEFAULT_YAW - currentYaw), Math.cos(DEFAULT_YAW - currentYaw));
    pitch = DEFAULT_PITCH;
    zoom = 1;
  }

  function project(point) {
    projected.set(point.x, point.y, point.z).project(camera);
    return {
      x: viewport.left + (projected.x + 1) * viewport.width * 0.5,
      y: viewport.top + (1 - projected.y) * viewport.height * 0.5,
      visible: Math.abs(projected.x) <= 1 && Math.abs(projected.y) <= 1 && Math.abs(projected.z) <= 1,
    };
  }

  function capture(focus) {
    if (lastTime === undefined || renderer.getContext().isContextLost()) return null;
    const image = document.createElement('canvas');
    image.width = 640;
    image.height = 400;
    const context = image.getContext('2d', { alpha: false });
    if (!context) return null;

    const ratio = image.width / image.height;
    const width = Math.min(canvas.width, canvas.height * ratio);
    const height = width / ratio;
    const x = (canvas.width - width) / 2;
    const y = (canvas.height - height) / 2;
    let frameCamera = camera;
    if (focus && [focus.x, focus.y, focus.z].every(Number.isFinite)) {
      const focusPoint = new THREE.Vector3(focus.x, focus.y, focus.z);
      const span = Number.isFinite(focus.width) ? clamp(focus.width, 13, 46) : 24;
      const halfWidth = (span * canvas.width) / (width * 2);
      const halfHeight = (span * canvas.height) / (width * 2);
      photoCamera.left = -halfWidth;
      photoCamera.right = halfWidth;
      photoCamera.top = halfHeight;
      photoCamera.bottom = -halfHeight;
      photoCamera.position.copy(camera.position).sub(cameraTarget).add(focusPoint);
      photoCamera.lookAt(focusPoint);
      photoCamera.updateProjectionMatrix();
      frameCamera = photoCamera;
    }

    const previousVisibility = photographer.root.visible;
    photographer.root.visible = false;
    try {
      // Read the WebGL buffer synchronously, before the presentation clears it.
      renderer.render(scene, frameCamera);
      context.fillStyle = '#b8d1c6';
      context.fillRect(0, 0, image.width, image.height);
      context.drawImage(canvas, x, y, width, height, 0, 0, image.width, image.height);
      return image.toDataURL('image/jpeg', 0.82);
    } catch {
      return null;
    } finally {
      photographer.root.visible = previousVisibility;
    }
  }

  window.addEventListener('keydown', (event) => {
    if (mode !== 'play' || event.ctrlKey || event.altKey || event.metaKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))) return;
    if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') keys.add(event.code);
    if (MOVEMENT_KEYS.has(event.code)) {
      event.preventDefault();
      keys.add(event.code);
      if (target !== canvas) canvas.focus({ preventScroll: true });
    }
    const usesFocusedButton = event.code === 'Space' && target instanceof HTMLElement
      && target.closest('button, a, [role="button"]');
    if ((event.code === 'KeyE' || event.code === 'Space') && !usesFocusedButton) {
      event.preventDefault();
      if (!event.repeat) onInteract?.();
    }
  });
  window.addEventListener('keyup', (event) => keys.delete(event.code));
  window.addEventListener('blur', clearInput);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInput();
  });

  canvas.addEventListener('pointerdown', (event) => {
    if (mode !== 'play' || drag || event.button !== 0) return;
    event.preventDefault();
    canvas.focus({ preventScroll: true });
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (mode !== 'play' || drag?.id !== event.pointerId) return;
    yaw -= (event.clientX - drag.x) * 0.007;
    pitch = clamp(pitch + (event.clientY - drag.y) * 0.005, 0.36, 1.16);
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
    event.preventDefault();
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.height : 1;
    zoom = clamp(zoom * Math.exp(-event.deltaY * scale * 0.0013), 0.72, 1.6);
  }, { passive: false });
  canvas.addEventListener('webglcontextlost', () => {
    renderer.setAnimationLoop(null);
    setMode('paused');
    onError?.(new Error('The WebGL context was lost.'));
  });

  function updatePlayer(delta) {
    const position = photographer.root.position;
    const previousX = position.x;
    const previousZ = position.z;
    if (mode === 'play') {
      const right = keys.has('KeyD') || keys.has('ArrowRight');
      const left = keys.has('KeyA') || keys.has('ArrowLeft');
      const down = keys.has('KeyS') || keys.has('ArrowDown');
      const up = keys.has('KeyW') || keys.has('ArrowUp');
      const running = keys.has('ShiftLeft') || keys.has('ShiftRight');
      move.set(Number(right) - Number(left) + joystick.x, Number(down) - Number(up) + joystick.y).clampLength(0, 1);

      const stride = (running ? RUN_SPEED : WALK_SPEED) * delta;
      const dx = (Math.cos(currentYaw) * move.x + Math.sin(currentYaw) * move.y) * stride;
      const dz = (-Math.sin(currentYaw) * move.x + Math.cos(currentYaw) * move.y) * stride;
      if ((dx || dz) && canWalk(previousX + dx, previousZ + dz)) {
        position.x += dx;
        position.z += dz;
      } else {
        if (dx && canWalk(previousX + dx, previousZ)) position.x += dx;
        if (dz && canWalk(position.x, previousZ + dz)) position.z += dz;
      }
      position.y = groundHeight(position.x, position.z);
    }

    const dx = position.x - previousX;
    const dz = position.z - previousZ;
    const speed = delta > 0 ? Math.hypot(dx, dz) / delta : 0;
    if (speed > 0.1) {
      const turn = Math.atan2(dx, dz) - heading;
      heading += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-17 * delta));
    }
    photographer.model.rotation.y = heading;
    photographer.update(delta, speed, reducedMotion.matches);
  }

  function updateCamera(delta) {
    const position = photographer.root.position;
    const intro = introView;
    playBlend = reducedMotion.matches ? Number(!intro) : damp(playBlend, Number(!intro), 5.8, delta);
    const cameraTrack = reducedMotion.matches && playBlend === 0 ? 1 : 1 - Math.exp(-8 * delta);
    cameraTarget.x += (position.x * playBlend - cameraTarget.x) * cameraTrack;
    cameraTarget.y += (THREE.MathUtils.lerp(3.5, position.y + 1.7, playBlend) - cameraTarget.y) * cameraTrack;
    cameraTarget.z += (position.z * playBlend - cameraTarget.z) * cameraTrack;

    const introSway = reducedMotion.matches ? 0 : Math.sin(time * 0.24) * 0.034;
    currentYaw = damp(currentYaw, intro ? DEFAULT_YAW + introSway : yaw, 13, delta);
    currentPitch = damp(currentPitch, intro ? 0.62 : pitch, 13, delta);
    currentZoom = damp(currentZoom, zoom, 13, delta);

    const distance = 118;
    const horizontal = Math.cos(currentPitch) * distance;
    camera.position.set(
      cameraTarget.x + Math.sin(currentYaw) * horizontal,
      cameraTarget.y + Math.sin(currentPitch) * distance,
      cameraTarget.z + Math.cos(currentYaw) * horizontal,
    );
    camera.lookAt(cameraTarget);

    const aspect = Math.max(0.1, viewport.width / Math.max(1, viewport.height));
    const desktop = clamp((viewport.width - 740) / 300, 0, 1) * clamp((aspect - 0.9) / 0.45, 0, 1);
    const introWidth = THREE.MathUtils.lerp(104, 136, desktop);
    const introHeight = Math.max(74, introWidth / aspect);
    const followHeight = Math.max(33, 24 / aspect) / currentZoom;
    const viewHeight = THREE.MathUtils.lerp(introHeight, followHeight, playBlend);
    const viewWidth = viewHeight * aspect;
    const shiftX = desktop * 0.15 * (1 - playBlend) * viewWidth;
    const shiftY = THREE.MathUtils.lerp(0.094 - desktop * 0.055, 0.045, playBlend) * viewHeight;
    camera.left = -viewWidth / 2 - shiftX;
    camera.right = viewWidth / 2 - shiftX;
    camera.top = viewHeight / 2 - shiftY;
    camera.bottom = -viewHeight / 2 - shiftY;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  setPlayer(SPAWN.x, SPAWN.z);
  resize();
  renderer.setAnimationLoop((now) => {
    const delta = lastTime === undefined ? 1 / 60 : clamp((now - lastTime) / 1000, 0, 0.05);
    lastTime = now;
    time += delta;

    try {
      updatePlayer(delta);
      world.update(time, delta);
      updateCamera(delta);
      renderer.render(scene, camera);
      const { x, y, z } = photographer.root.position;
      onFrame?.({ x, y, z, heading, project, cameraHeading: currentYaw });
    } catch (error) {
      renderer.setAnimationLoop(null);
      clearInput();
      onError?.(error);
    }
  });

  return { setMode, setJoystick, setPlayer, resetView, resize, capture };
}
