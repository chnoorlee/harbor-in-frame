import { CHARACTER_SCALE, WALK_SPEED, RUN_SPEED } from './character-metrics.js';
import { characterStrideLength } from './character-gait.js';

const TAU = Math.PI * 2;
const clamp01 = value => Math.max(0, Math.min(1, value));
const damp = (from, to, rate, delta) => to + (from - to) * Math.exp(-rate * delta);

/** Preserve foreground elapsed time while keeping every collision move short.
 * Discard a long suspended-tab backlog instead of teleporting on return.
 */
export function splitMotionFrame(seconds) {
  const elapsed = Number.isFinite(seconds) ? Math.max(0, Math.min(.25, seconds)) : 0;
  const steps = Math.ceil(elapsed * 60);
  return { elapsed, steps, stepDelta: steps ? elapsed / steps : 0 };
}

/** Project the requested velocity along each wall axis. The speed already
 * includes analogue-stick strength, so only the normalized direction belongs
 * in this projection. Try the dominant component first at a tight corner.
 */
export function wallSlideCandidates(x, y, speed) {
  const magnitude = Math.hypot(x, y);
  if (!Number.isFinite(magnitude + speed) || magnitude < 1e-8 || speed <= 0) return [];
  const candidates = [];
  if (Math.abs(x) > 1e-8) candidates.push({ x: Math.sign(x), y: 0, speed: speed * Math.abs(x) / magnitude });
  if (Math.abs(y) > 1e-8) candidates.push({ x: 0, y: Math.sign(y), speed: speed * Math.abs(y) / magnitude });
  return candidates.sort((a, b) => b.speed - a.speed);
}

/** A distance-driven stride: slow walking shortens both the step and cadence;
 * idle, paused and airborne characters never continue cycling their feet.
 */
export function createWalkCycle({ scale = CHARACTER_SCALE, walkSpeed = WALK_SPEED, runSpeed = RUN_SPEED, gait = {}, phase: initialPhase = 0 } = {}) {
  let phase = Number.isFinite(initialPhase) ? ((initialPhase % TAU) + TAU) % TAU : 0;
  let strength = 0;
  let run = 0;
  let state = 'idle', previousState = 'idle', stateTime = 0;
  return {
    get phase() { return phase; },
    get strength() { return strength; },
    get run() { return run; },
    get state() { return state; },
    get transition() { return { from: previousState, to: state, progress: Math.min(1, stateTime / .16) }; },
    reset() { phase = 0; strength = 0; run = 0; state = previousState = 'idle'; stateTime = 0; },
    advance(speed, seconds, { active = true, grounded = true, reducedMotion = false, angularSpeed = 0, interacting = false } = {}) {
      const delta = Number.isFinite(seconds) ? Math.max(0, Math.min(.25, seconds)) : 0;
      const travelSpeed = Number.isFinite(speed) ? Math.max(0, speed) : 0;
      const moving = active && grounded && travelSpeed > .005;
      const turning = active && grounded && !moving && Number.isFinite(angularSpeed) && Math.abs(angularSpeed) > .45;
      const stride = moving ? Math.sqrt(clamp01(travelSpeed / walkSpeed)) : turning ? Math.min(.26, Math.abs(angularSpeed) * .08) : 0;
      strength = damp(strength, stride, moving ? 15 : 22, delta);
      run = damp(run, moving ? clamp01((travelSpeed - walkSpeed) / Math.max(.001, runSpeed - walkSpeed)) : 0, 12, delta);
      if (moving) {
        const distance = characterStrideLength(Math.max(.08, strength), run * strength, gait) * scale;
        phase = (phase + travelSpeed * delta * TAU / distance) % TAU;
      } else if (turning) {
        phase = (phase + Math.abs(angularSpeed) * delta * 1.5) % TAU;
      }
      if (strength < .0001) strength = 0;
      const nextState = interacting ? 'interact' : !grounded ? 'airborne' : moving
        ? (strength < stride * .8 ? 'start' : run > .35 ? 'run' : 'walk')
        : turning ? 'turn' : strength > .015 ? 'stop' : 'idle';
      if (nextState !== state) { previousState = state; state = nextState; stateTime = 0; }
      else stateTime += delta;
      return Math.sin(phase) * strength * (reducedMotion ? .28 : .59);
    },
  };
}
