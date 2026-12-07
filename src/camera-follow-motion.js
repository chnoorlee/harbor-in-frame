import { Quaternion, Vector3 } from 'three';

const wrapped = angle => Math.atan2(Math.sin(angle), Math.cos(angle));

/** Return from an avoidance angle gradually, on the side already being used. */
export function recoverFollowYaw(previousYaw, seconds) {
  const yaw = Number.isFinite(previousYaw) ? wrapped(previousYaw) : 0;
  const delta = Number.isFinite(seconds) ? Math.max(0, Math.min(.25, seconds)) : 0;
  const magnitude = Math.abs(yaw);
  // Integrate the capped turn rate exactly so 15 fps and 60 fps recover alike.
  const linearTime = Math.min(delta, Math.max(0, (magnitude - 1.6 / 3.5) / 1.6));
  const next = Math.sign(yaw) * (magnitude - 1.6 * linearTime) * Math.exp(-3.5 * (delta - linearTime));
  return Math.abs(next) < .001 ? 0 : next;
}

/** Carry the camera's existing local orbit with the moving spherical actor.
 * Smooth changes in framing/heading afterwards, rather than making the camera
 * chase a stale world-space anchor. Overview transitions and teleports reset it.
 */
export function createFollowTransport() {
  const previousPosition = new Vector3(), previousNormal = new Vector3();
  const turn = new Quaternion();
  let following = false;
  return {
    reset() { following = false; },
    update({position, normal, focus, rotation, enabled = true}) {
      const carry = enabled && following && position.distanceToSquared(previousPosition) < 4
        && normal.dot(previousNormal) > .5;
      if (carry) {
        turn.setFromUnitVectors(previousNormal, normal);
        focus.sub(previousPosition).applyQuaternion(turn).add(position);
        rotation.premultiply(turn).normalize();
      }
      previousPosition.copy(position);
      previousNormal.copy(normal);
      following = enabled;
      return carry;
    },
  };
}
