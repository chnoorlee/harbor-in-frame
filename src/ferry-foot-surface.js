import { Matrix4, Vector3 } from 'three';

/** The current passenger boat transform, matching planet-world's ride pose.
 * Its deck planks top out at .8405. Boarding still queries the actual shore;
 * the gangway animation is not misrepresented as a stationary ground plane.
 */
export function createFerryFootSurface({ surfaceRadius, queryGround } = {}) {
  const matrix = new Matrix4(), inverse = new Matrix4();
  const up = new Vector3(), forward = new Vector3(), right = new Vector3(), position = new Vector3();
  const local = new Vector3();
  const supportId = 'passenger-ferry-deck';
  let active = false;
  function update(voyage) {
    active = Boolean(voyage && voyage.rider.speed <= .005);
    if (!active) return;
    const boat = voyage.boat;
    up.copy(boat.direction).normalize();
    forward.copy(boat.heading).addScaledVector(up, -boat.heading.dot(up)).normalize();
    right.crossVectors(up, forward).normalize();
    position.copy(up).multiplyScalar(surfaceRadius(up) + (boat.lift ?? .08));
    matrix.makeBasis(right, up, forward).setPosition(position);
    inverse.copy(matrix).invert();
  }
  function query(point) {
    if (active) {
      local.copy(point).applyMatrix4(inverse);
      if (Math.abs(local.x) <= .533 && local.z >= -.28 && local.z <= 1.20 && Math.abs(local.y - .8405) < .16) {
        return { point: new Vector3(local.x, .8405, local.z).applyMatrix4(matrix),
          normal: up.clone(), supportId, matrixWorld: matrix };
      }
    }
    return queryGround?.(point) ?? null;
  }
  return { update, query, resolve: id => active && id === supportId ? matrix : null,
    get active() { return active; }, get matrixWorld() { return active ? matrix : null; } };
}
