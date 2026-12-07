import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three';
import { CHARACTER_UNIT } from './character-metrics.js';

export const FOLLOW_ELEVATION = 0.18;
export const MIN_ELEVATION = 0.12;
export const MAX_ELEVATION = 1.42;
const { clamp, lerp } = MathUtils;

/** Keep the courier low in a wide street view without cropping a zoomed shot.
 * This is a lens shift, leaving the physical camera and collision boom alone.
 */
export function followVerticalOffset({ wide = 1, zoom = 1, ferry = 0 } = {}) {
  return -.085 * clamp(wide, 0, 1) * clamp((1.32 - zoom) / .32, 0, 1) * (1 - clamp(ferry, 0, 1)) || 0;
}

/** A chest-height, spherical third-person boom. All vectors are world-space. */
export function createFollowPose() {
  const focus = new Vector3();
  const eye = new Vector3();
  const back = new Vector3();
  const rotation = new Quaternion();
  const matrix = new Matrix4();
  return {
    focus, eye, back, rotation,
    sample({ position, normal, forward, aspect = 1.4, zoom = 1, elevation = FOLLOW_ELEVATION, ferry = 0 }) {
      const portrait = clamp((1 - aspect) / 0.55, 0, 1);
      const fov = lerp(58, 66, portrait);
      const distance = lerp(4.2, 5.8, portrait) * CHARACTER_UNIT * lerp(1, 1.32, ferry) / clamp(zoom, 0.72, 1.32);
      const angle = clamp(elevation, MIN_ELEVATION, MAX_ELEVATION);
      // Looking slightly ahead leaves room for the street and places the courier below centre.
      const focusHeight = lerp(1.35, 1.22, clamp((zoom - 1) / 0.32, 0, 1)) * CHARACTER_UNIT;
      focus.copy(position).addScaledVector(normal, focusHeight).addScaledVector(forward, 0.35 * CHARACTER_UNIT);
      back.copy(normal).multiplyScalar(Math.sin(angle)).addScaledVector(forward, -Math.cos(angle)).normalize();
      eye.copy(focus).addScaledVector(back, distance);
      matrix.lookAt(eye, focus, normal);
      rotation.setFromRotationMatrix(matrix);
      return { focus, eye, back, rotation, distance, fov };
    },
  };
}

/** Check the actual camera-to-marker segment, not the overview camera's direction. */
export function visibleAboveGlobe(eye, point, radius) {
  const dx = point.x - eye.x, dy = point.y - eye.y, dz = point.z - eye.z;
  const lengthSq = dx * dx + dy * dy + dz * dz;
  if (lengthSq < 1e-10) return true;
  const t = clamp(-(eye.x * dx + eye.y * dy + eye.z * dz) / lengthSq, 0, 1);
  const x = eye.x + dx * t, y = eye.y + dy * t, z = eye.z + dz * t;
  return x * x + y * y + z * z >= radius * radius;
}
