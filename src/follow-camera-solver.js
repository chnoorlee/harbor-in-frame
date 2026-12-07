import { MathUtils, Quaternion, Vector3 } from 'three';
import { createFollowPose, FOLLOW_ELEVATION, MIN_ELEVATION, MAX_ELEVATION } from './planet-camera.js';

const YAW_STEPS = [0, 0.35, -0.35, 0.70, -0.70, 1.13, -1.13, Math.PI / 2, -Math.PI / 2];
const HEIGHT_STEPS = [0.34, 0.48, 0.65, 0.88, 1.12, MAX_ELEVATION];
const BOOM_RATIOS = [1, 0.90, 0.80];
const BODY_HEIGHTS = [0.25, 1.05, 1.95];

/** Prefer a close, low view beside an obstruction before climbing above roofs.
 * The returned pose is reused on the next call. This never changes the input
 * movement basis; viewForward tells the caller which way the solved view faces.
 */
export function createFollowSolver(obstacles) {
  const sampler = createFollowPose();
  const facing = new Vector3();
  const eye = new Vector3();
  const bodyPoint = new Vector3();
  const ray = new Vector3();
  const vertical = new Vector3();
  const relative = new Vector3();
  const sampleOptions = {};
  const result = {
    focus: new Vector3(), eye: new Vector3(), back: new Vector3(),
    rotation: new Quaternion(), viewForward: new Vector3(),
    distance: 0, minDistance: 0, fov: 48, yaw: 0, elevation: FOLLOW_ELEVATION, clear: false,
  };

  function framingDistance(pose, options, elevation, aspect) {
    const tangent = Math.tan(MathUtils.degToRad(pose.fov * 0.5));
    vertical.copy(options.normal).multiplyScalar(Math.cos(elevation)).addScaledVector(facing, Math.sin(elevation));
    let minimum = 0.15;
    for (let end = 0; end < 2; end++) {
      relative.copy(options.position).addScaledVector(options.normal, end ? 2.15 : 0).sub(pose.focus);
      const offset = relative.dot(pose.back);
      minimum = Math.max(minimum,
        offset + Math.abs(relative.dot(vertical)) / (0.95 * tangent),
        offset + 0.46 / (0.88 * tangent * aspect),
        offset + 0.15);
    }
    // Stay just inside the screen limits despite projection rounding.
    return minimum + 0.001;
  }

  function save(pose, distance, minDistance, yaw, elevation, clear) {
    result.focus.copy(pose.focus);
    result.back.copy(pose.back);
    result.eye.copy(pose.focus).addScaledVector(pose.back, distance);
    result.rotation.copy(pose.rotation);
    result.viewForward.copy(facing);
    result.distance = distance;
    result.minDistance = minDistance;
    result.fov = pose.fov;
    result.yaw = yaw;
    result.elevation = elevation;
    result.clear = clear;
  }

  function solve(options) {
    const baseElevation = MathUtils.clamp(options.elevation ?? FOLLOW_ELEVATION, MIN_ELEVATION, MAX_ELEVATION);
    const previousYaw = MathUtils.clamp(options.preferredYaw ?? 0, -Math.PI / 2, Math.PI / 2);
    const aspect = Math.max(0.1, options.aspect ?? 1.4);
    const yawCount = options.manualOrbit ? 1 : YAW_STEPS.length + 1;
    Object.assign(sampleOptions, options);
    let bestFallback = -Infinity;
    let solved = false;
    let lastElevation = -Infinity;

    // Complete each low-angle tier before considering a higher view. Within a
    // tier, favour the nearest unobstructed rear view and retain a stable side.
    for (let heightIndex = -1; heightIndex < HEIGHT_STEPS.length; heightIndex++) {
      const elevation = Math.max(baseElevation, heightIndex < 0 ? baseElevation : HEIGHT_STEPS[heightIndex]);
      if (elevation <= lastElevation + 1e-5) continue;
      lastElevation = elevation;
      let bestScore = Infinity;
      for (let yawIndex = 0; yawIndex < yawCount; yawIndex++) {
        const yaw = yawIndex < YAW_STEPS.length ? YAW_STEPS[yawIndex] : previousYaw;
        facing.copy(options.forward).addScaledVector(options.normal, -options.forward.dot(options.normal)).normalize();
        facing.applyAxisAngle(options.normal, yaw);
        sampleOptions.forward = facing;
        sampleOptions.elevation = elevation;
        const pose = sampler.sample(sampleOptions);
        const available = obstacles.constrainDistance(pose.focus, pose.back, pose.distance);
        const minDistance = framingDistance(pose, options, elevation, aspect);

        for (let boomIndex = 0; boomIndex < BOOM_RATIOS.length; boomIndex++) {
          const distance = Math.max(Math.min(2.9, pose.distance), pose.distance * BOOM_RATIOS[boomIndex]);
          if (distance > available + 0.015) continue;
          if (distance < minDistance) continue;
          eye.copy(pose.focus).addScaledVector(pose.back, distance);
          let visibility = 1;
          for (const height of BODY_HEIGHTS) {
            bodyPoint.copy(options.position).addScaledVector(options.normal, height);
            ray.subVectors(eye, bodyPoint);
            const length = ray.length();
            visibility = Math.min(visibility, obstacles.constrainDistance(bodyPoint, ray, length) / length);
          }
          const clear = visibility >= 0.995;
          const score = Math.abs(yaw) * 0.24 + Math.abs(yaw - previousYaw) * 0.08
            + (1 - distance / pose.distance) * 0.45;
          if (clear && score < bestScore) {
            bestScore = score;
            save(pose, distance, minDistance, yaw, elevation, true);
            solved = true;
          } else if (!solved) {
            const quality = visibility * 8 - (elevation - baseElevation) * 0.6 - score;
            if (quality > bestFallback) {
              bestFallback = quality;
              save(pose, distance, minDistance, yaw, elevation, false);
            }
          }
        }
      }
      if (solved) break;
    }

    // Fully enclosed old positions still produce a finite pose; the runtime's
    // final obstruction check and safe-position recovery handle this rare case.
    if (bestFallback === -Infinity && !solved) {
      facing.copy(options.forward);
      sampleOptions.forward = facing;
      sampleOptions.elevation = baseElevation;
      const pose = sampler.sample(sampleOptions);
      const distance = Math.max(0.8, obstacles.constrainDistance(pose.focus, pose.back, pose.distance));
      save(pose, distance, framingDistance(pose, options, baseElevation, aspect), 0, baseElevation, false);
    }
    return result;
  }

  return { solve };
}
