import { WALK_SPEED, RUN_SPEED } from './character-metrics.js';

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
export function createWalkCycle() {
  let phase = 0;
  let strength = 0;
  return {
    get phase() { return phase; },
    get strength() { return strength; },
    reset() { phase = 0; strength = 0; },
    advance(speed, seconds, { active = true, grounded = true, reducedMotion = false } = {}) {
      const delta = Number.isFinite(seconds) ? Math.max(0, Math.min(.25, seconds)) : 0;
      const travelSpeed = Number.isFinite(speed) ? Math.max(0, speed) : 0;
      const moving = active && grounded && travelSpeed > .005;
      const stride = moving ? Math.sqrt(clamp01(travelSpeed / WALK_SPEED)) : 0;
      if (moving) {
        const run = clamp01((travelSpeed - WALK_SPEED) / (RUN_SPEED - WALK_SPEED));
        // Keep the established 10.8 / 15 rad/s walk / run cadence at full input.
        const radiansPerDistance = (10.8 / WALK_SPEED) * (1 - run) + (15 / RUN_SPEED) * run;
        phase = (phase + travelSpeed * delta * radiansPerDistance / stride) % TAU;
      }
      strength = damp(strength, stride, moving ? 15 : 22, delta);
      if (strength < .0001) strength = 0;
      return Math.sin(phase) * strength * (reducedMotion ? .28 : .59);
    },
  };
}
