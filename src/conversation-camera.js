import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three';
import { CHARACTER_UNIT, BODY_HEIGHT, BODY_HALF_WIDTH, CAMERA_NEAR } from './character-metrics.js';

const ELEVATIONS = [.13, .32, .58, .88, 1.12, 1.42];
const YAW_OFFSETS = [0, .35, -.35, .7, -.7, 1.05, -1.05, 1.4, -1.4, 1.8, -1.8, 2.2, -2.2, 2.7, -2.7, Math.PI];
const BODY_HEIGHTS = [.3, 1.1, 2.05].map(height => height * CHARACTER_UNIT);
const SOLO_BODY_HEIGHTS = [.25, 1.1, 1.95].map(height => height * CHARACTER_UNIT);
const BODY_ENDS = [0, BODY_HEIGHT];

/** Frame both people above the paper dialogue; walls must not crop their bodies. */
export function createConversationCamera(obstacles, { soloObstacles = obstacles } = {}) {
  const result = {
    focus: new Vector3(), eye: new Vector3(), rotation: new Quaternion(),
    distance: 0, minDistance: 0, fov: 48, clear: false, elevation: .13, yaw: 0,
  };
  const up = new Vector3(), heroUp = new Vector3(), otherUp = new Vector3();
  const across = new Vector3(), back = new Vector3(), right = new Vector3(), vertical = new Vector3(), bodySide = new Vector3();
  const focus = new Vector3(), eye = new Vector3(), point = new Vector3(), ray = new Vector3(), relative = new Vector3();
  const matrix = new Matrix4();

  function keep(distance, minDistance, elevation, yaw, clear) {
    result.focus.copy(focus);
    result.eye.copy(eye);
    result.distance = distance;
    result.minDistance = minDistance;
    result.elevation = elevation;
    result.yaw = yaw;
    result.clear = clear;
    matrix.lookAt(eye, focus, up);
    result.rotation.setFromRotationMatrix(matrix);
  }

  return {
    sample({ hero, other = null, normal, heading, aspect = 1.5 }) {
      const viewObstacles = other ? obstacles : soloObstacles;
      const safeAspect = Math.max(.1, aspect);
      const portrait = MathUtils.clamp((1 - safeAspect) / .55, 0, 1);
      result.fov = MathUtils.lerp(48, 64, portrait);
      heroUp.copy(normal).normalize();
      up.copy(heroUp);
      if (other) {
        otherUp.copy(other).normalize();
        up.add(otherUp).normalize();
        across.subVectors(other, hero).addScaledVector(up, -across.dot(up));
        focus.copy(hero).lerp(other, .56).addScaledVector(up, 1.05 * CHARACTER_UNIT);
      } else {
        across.crossVectors(up, heading);
        focus.copy(hero).addScaledVector(up, 1.08 * CHARACTER_UNIT);
      }
      if (across.lengthSq() < 1e-10) across.crossVectors(up, heading);
      if (across.lengthSq() < 1e-10) {
        across.set(Math.abs(up.x) < .9 ? 1 : 0, Math.abs(up.x) < .9 ? 0 : 1, 0);
        across.addScaledVector(up, -across.dot(up));
      }
      across.normalize();
      const actorCount = other ? 2 : 1;
      const preferredAngle = other ? -1.35 : -Math.PI / 2;
      const tangent = Math.tan(MathUtils.degToRad(result.fov / 2));
      let bestFallback = -Infinity;
      let found = false;

      // Search the whole low-angle ring before raising the camera over a roof.
      for (const elevation of ELEVATIONS) {
        let bestScore = Infinity;
        for (const offset of YAW_OFFSETS) {
          const angle = preferredAngle + offset;
          back.copy(across).applyAxisAngle(up, angle).multiplyScalar(Math.cos(elevation))
            .addScaledVector(up, Math.sin(elevation)).normalize();
          right.crossVectors(up, back).normalize();
          vertical.crossVectors(back, right).normalize();

          // Runtime shifts the picture upwards by .20 NDC. These asymmetric
          // bounds keep feet above the bottom paper card and leave headroom.
          let minDistance = CAMERA_NEAR * 1.25;
          for (let actorIndex = 0; actorIndex < actorCount; actorIndex++) {
            const actor = actorIndex ? other : hero;
            const actorUp = actorIndex ? otherUp : heroUp;
            for (const height of BODY_ENDS) {
              relative.copy(actor).addScaledVector(actorUp, height).sub(focus);
              const depth = relative.dot(back);
              const x = relative.dot(right);
              const y = relative.dot(vertical);
              minDistance = Math.max(minDistance,
                depth + (Math.abs(x) + BODY_HALF_WIDTH) / (.88 * tangent * safeAspect),
                depth + Math.abs(y) / ((y < 0 ? .60 : .73) * tangent),
                depth + CAMERA_NEAR * 1.25);
            }
          }
          minDistance += .035 * CHARACTER_UNIT;
          const desiredDistance = Math.max((other ? 4.3 : 3.8) * CHARACTER_UNIT, minDistance);
          const available = viewObstacles.constrainDistance(focus, back, desiredDistance);
          // Collision can shorten a boom only while the complete people fit.
          const distance = available >= minDistance ? Math.min(desiredDistance, available) : desiredDistance;
          eye.copy(focus).addScaledVector(back, distance);
          let visibility = Math.min(1, available / distance);
          let heroX = 0, otherX = 0;
          for (let actorIndex = 0; actorIndex < actorCount; actorIndex++) {
            const actor = actorIndex ? other : hero;
            const actorUp = actorIndex ? otherUp : heroUp;
            for (const height of BODY_HEIGHTS) {
              point.copy(actor).addScaledVector(actorUp, height);
              ray.subVectors(eye, point);
              const span = ray.length();
              visibility = Math.min(visibility, viewObstacles.constrainDistance(point, ray, span) / span);
            }
            if (!other) {
              bodySide.subVectors(eye, actor).crossVectors(actorUp, bodySide).normalize();
              for (const height of SOLO_BODY_HEIGHTS) for (const width of [-BODY_HALF_WIDTH, 0, BODY_HALF_WIDTH]) {
                point.copy(actor).addScaledVector(actorUp, height).addScaledVector(bodySide, width);
                ray.subVectors(point, eye);
                const span = ray.length();
                // Inspect the full silhouette from the camera. Casting out of
                // a foot or shoulder inside a facade incorrectly ignores it.
                if (span > 1e-8) visibility = Math.min(visibility, viewObstacles.constrainDistance(eye, ray, span) / span);
              }
            }
            relative.copy(actor).addScaledVector(actorUp, 1.3 * CHARACTER_UNIT).sub(focus);
            const projectedX = relative.dot(right) / ((distance - relative.dot(back)) * tangent * safeAspect);
            if (actorIndex) otherX = projectedX;
            else heroX = projectedX;
          }
          const clear = visibility >= .995;
          const separation = other ? otherX - heroX : 1;
          const orderingCost = other && separation < 0 ? .8 : 0;
          const overlapCost = other ? Math.max(0, .20 - Math.abs(separation)) * 6 : 0;
          const score = Math.abs(offset) * .12 + orderingCost + overlapCost + distance * .012;
          if (clear && score < bestScore) {
            bestScore = score;
            keep(distance, minDistance, elevation, angle, true);
            found = true;
          } else if (!found) {
            const fallbackScore = visibility * 10 - elevation * .5 - score;
            if (fallbackScore > bestFallback) {
              bestFallback = fallbackScore;
              keep(distance, minDistance, elevation, angle, false);
            }
          }
        }
        if (found) break;
      }
      return result;
    },
  };
}
