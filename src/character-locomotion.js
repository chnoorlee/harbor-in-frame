import { Vector3 } from 'three';

const EPSILON = .005;
const damp = (from, to, rate, delta) => to + (from - to) * Math.exp(-rate * delta);

/** Turn the courier before taking a new step. Keeping the displacement in
 * world space also keeps a release/braking gesture independent of the camera.
 * The caller transports this state whenever it advances around the globe.
 */
export function createCharacterLocomotion() {
  const travel = new Vector3();
  const desired = new Vector3();
  const cross = new Vector3();
  let pace = 0;
  let speed = 0;
  return {
    direction: travel,
    get speed() { return speed; },
    reset() { pace = speed = 0; travel.set(0, 0, 0); },
    stop() { pace = speed = 0; },
    transport(rotation) { travel.applyQuaternion(rotation); },
    accept(direction, actualSpeed) { travel.copy(direction); speed = actualSpeed; },
    advance({ input, normal, heading, targetSpeed, delta }) {
      const elapsed = Number.isFinite(delta) ? Math.max(0, Math.min(.25, delta)) : 0;
      if (elapsed === 0) return speed;
      const requested = Number.isFinite(targetSpeed) ? Math.max(0, targetSpeed) : 0;
      desired.copy(input).addScaledVector(normal, -input.dot(normal));
      const steering = requested > 0 && desired.lengthSq() > 1e-10;
      if (steering) {
        desired.normalize();
        const cosine = Math.max(-1, Math.min(1, heading.dot(desired)));
        const sine = cross.crossVectors(heading, desired).dot(normal);
        // Pick a consistent side for an exact about-face, including -0.
        const angle = cosine < 0 && Math.abs(sine) < 1e-10 ? Math.PI : Math.atan2(sine, cosine);
        heading.applyAxisAngle(normal, angle * (1 - Math.exp(-26 * elapsed))).normalize();
        pace = damp(pace, requested, requested > pace ? 18 : 26, elapsed);
        const alignment = Math.max(0, heading.dot(desired));
        speed = pace * alignment * alignment;
        travel.copy(heading);
      } else {
        // Brake from the velocity actually applied on the previous step, not
        // from a hidden full-speed pace while the character was turning.
        speed = damp(speed, 0, 26, elapsed);
        pace = speed;
      }
      if (speed < EPSILON) speed = 0;
      if (!steering && speed === 0) pace = 0;
      return speed;
    },
  };
}
