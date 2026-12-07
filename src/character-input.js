/** Keyboard codes that steer the courier; aliases represent the same axis. */
export const MOVEMENT_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD',
  'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight',
]);

const RUN_KEYS = new Set(['ShiftLeft', 'ShiftRight']);
const DRAG_DEAD_ZONE = 8;
const DRAG_RADIUS = 65;
const TAP_DURATION = 350;

/** A gesture starts only when its first directional key is pressed.
 * Pass pointerActive while a pointer already owns the movement basis.
 * Shift, key repeats and changes to a held chord never start a new gesture.
 */
export function createMovementKeys() {
  const held = new Set();
  const active = () => [...held].some(code => MOVEMENT_KEYS.has(code));
  return {
    get active() { return active(); },
    press(code, { pointerActive = false } = {}) {
      const directional = MOVEMENT_KEYS.has(code);
      if (!directional && !RUN_KEYS.has(code)) return { handled: false, started: false };
      const started = directional && !held.has(code) && !active() && !pointerActive;
      held.add(code);
      return { handled: true, started };
    },
    release(code) { return held.delete(code); },
    read() {
      const right = held.has('KeyD') || held.has('ArrowRight');
      const left = held.has('KeyA') || held.has('ArrowLeft');
      const up = held.has('KeyW') || held.has('ArrowUp');
      const down = held.has('KeyS') || held.has('ArrowDown');
      const x = Number(right) - Number(left);
      const y = Number(up) - Number(down);
      const length = Math.max(1, Math.hypot(x, y));
      return { x: x / length, y: y / length, running: held.has('ShiftLeft') || held.has('ShiftRight') };
    },
    clear() { held.clear(); },
  };
}

/** Pointer displacement maps to an analogue stick in screen coordinates.
 * Crossing the shared 8px threshold permanently disqualifies this press as
 * a tap. Supply elapsed milliseconds to canTap when releasing the pointer.
 */
export function createDragGesture(startX, startY) {
  if (!Number.isFinite(startX) || !Number.isFinite(startY)) throw new TypeError('Pointer coordinates must be finite.');
  let moved = 0;
  let dragging = false;
  let x = 0;
  let y = 0;
  return {
    get moved() { return moved; },
    get dragging() { return dragging; },
    update(clientX, clientY) {
      if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return { x, y };
      const dx = clientX - startX;
      const dy = clientY - startY;
      const distance = Math.hypot(dx, dy);
      moved = Math.max(moved, distance);
      dragging ||= distance >= DRAG_DEAD_ZONE;
      const strength = Math.min(1, Math.max(0, (distance - DRAG_DEAD_ZONE) / (DRAG_RADIUS - DRAG_DEAD_ZONE)));
      x = strength > 0 ? dx / distance * strength : 0;
      y = strength > 0 ? dy / distance * strength : 0;
      return { x, y };
    },
    canTap(elapsedMs = 0) {
      return !dragging && Number.isFinite(elapsedMs) && elapsedMs >= 0 && elapsedMs <= TAP_DURATION;
    },
  };
}
