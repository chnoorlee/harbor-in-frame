import { Box3, Matrix4, Vector3 } from 'three';

function opaqueSolid(mesh) {
  if (!mesh.isMesh || mesh.isSkinnedMesh || !mesh.visible || mesh.userData.cameraObstacle === false) return false;
  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  if (!materials.length || materials.some(material => !material || !material.visible
    || !(material.isMeshStandardMaterial || material.isMeshToonMaterial)
    || material.transparent || material.opacity < 0.99 || !material.depthWrite)) return false;

  // The globe is handled by terrain clearance. Leaves, light cones and ornamental
  // curves should not pull a close camera into a character's back.
  const geometry = mesh.geometry;
  if (!geometry || /Sphere|Icosahedron|Dodecahedron|Plane|Circle|Torus|Tube/.test(geometry.type)) return false;
  const parameters = geometry.parameters;
  if (parameters?.radiusTop < parameters?.radiusBottom * 0.75 && parameters.radialSegments > 4) return false;
  return true;
}

/** Cache the large opaque pieces of a completed, static world once.
 * Call before adding actors. Set userData.cameraObstacle=false on an animated
 * group to opt its whole subtree out. World transforms must then remain static.
 */
export function createCameraObstacles(scene, {
  radius = 0.28,
  minDistance = 0.8,
  minThickness = 0.06,
  minFaceSize = 0.65,
  minLength = 0.9,
  maxSize = 16,
  ignoreInside = true,
} = {}) {
  const colliders = [];
  const instance = new Matrix4();
  const transform = new Matrix4();
  const inverse = new Matrix4();
  const dimensions = new Vector3();
  const scale = new Vector3();
  const center = new Vector3();
  const worldBounds = new Box3();
  const localBounds = new Box3();
  const padding = Math.max(0, radius);
  scene.updateMatrixWorld(true);

  function add(geometry, matrix) {
    if (Math.abs(matrix.determinant()) < 1e-10) return;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    if (!geometry.boundingBox || geometry.boundingBox.isEmpty()) return;
    localBounds.copy(geometry.boundingBox);
    localBounds.getSize(dimensions);
    scale.setFromMatrixScale(matrix);
    dimensions.multiply(scale);
    const sizes = [dimensions.x, dimensions.y, dimensions.z].sort((a, b) => a - b);
    if (sizes.some(size => !Number.isFinite(size)) || sizes[0] < minThickness
      || sizes[1] < minFaceSize || sizes[2] < minLength || sizes[2] > maxSize) return;

    inverse.copy(matrix).invert();
    const e = inverse.elements;
    // Transforming a world-space sphere into local space needs a different
    // expansion for each inverse row (also handles nonuniform scale / shear).
    const inverseScaleX = Math.hypot(e[0], e[4], e[8]);
    const inverseScaleY = Math.hypot(e[1], e[5], e[9]);
    const inverseScaleZ = Math.hypot(e[2], e[6], e[10]);
    const px = padding * inverseScaleX;
    const py = padding * inverseScaleY;
    const pz = padding * inverseScaleZ;
    worldBounds.copy(localBounds).applyMatrix4(matrix);
    worldBounds.getCenter(center);
    const worldRadius = worldBounds.getSize(dimensions).length() * 0.5;
    const broadRadius = worldRadius + padding;
    colliders.push({
      inverse: Float64Array.from(e),
      centerX: center.x, centerY: center.y, centerZ: center.z,
      radiusSq: broadRadius * broadRadius,
      worldRadius, inverseScaleX, inverseScaleY, inverseScaleZ,
      minX: localBounds.min.x - px, maxX: localBounds.max.x + px,
      minY: localBounds.min.y - py, maxY: localBounds.max.y + py,
      minZ: localBounds.min.z - pz, maxZ: localBounds.max.z + pz,
      bounds: localBounds.clone(),
    });
  }

  function visit(object) {
    if (!object.visible || object.userData.cameraObstacle === false) return;
    if (opaqueSolid(object)) {
      if (object.isInstancedMesh) {
        for (let i = 0; i < object.count; i++) {
          object.getMatrixAt(i, instance);
          transform.multiplyMatrices(object.matrixWorld, instance);
          add(object.geometry, transform);
        }
      } else add(object.geometry, object.matrixWorld);
    }
    for (const child of object.children) visit(child);
  }
  visit(scene);

  function constrainDistance(focus, direction, maxDistance, sightline = false, candidates = colliders) {
    if (!Number.isFinite(maxDistance) || maxDistance <= 0) return 0;
    const length = direction.length();
    if (!Number.isFinite(length) || length < 1e-10) return maxDistance;
    const dx = direction.x / length;
    const dy = direction.y / length;
    const dz = direction.z / length;
    let closest = maxDistance;
    for (const box of candidates) {
      const cx = box.centerX - focus.x;
      const cy = box.centerY - focus.y;
      const cz = box.centerZ - focus.z;
      const along = Math.max(0, Math.min(closest, cx * dx + cy * dy + cz * dz));
      const sx = cx - dx * along, sy = cy - dy * along, sz = cz - dz * along;
      if (sx * sx + sy * sy + sz * sz > box.radiusSq) continue;

      const e = box.inverse;
      const ox = e[0] * focus.x + e[4] * focus.y + e[8] * focus.z + e[12];
      const oy = e[1] * focus.x + e[5] * focus.y + e[9] * focus.z + e[13];
      const oz = e[2] * focus.x + e[6] * focus.y + e[10] * focus.z + e[14];
      const { min, max } = box.bounds;
      const minX = sightline ? min.x : box.minX, maxX = sightline ? max.x : box.maxX;
      const minY = sightline ? min.y : box.minY, maxY = sightline ? max.y : box.maxY;
      const minZ = sightline ? min.z : box.minZ, maxZ = sightline ? max.z : box.maxZ;
      // The normal follow target may leave architecture containing it. A solo
      // portrait opts out: an eye inside a small street object is never clear.
      if (ox >= min.x && ox <= max.x && oy >= min.y && oy <= max.y && oz >= min.z && oz <= max.z) {
        if (ignoreInside && !sightline) continue;
        return 0;
      }
      const vx = e[0] * dx + e[4] * dy + e[8] * dz;
      const vy = e[1] * dx + e[5] * dy + e[9] * dz;
      const vz = e[2] * dx + e[6] * dy + e[10] * dz;
      let near = 0, far = closest;
      // Keep t in world-distance units: do not normalize the transformed ray.
      if (Math.abs(vx) < 1e-12) {
        if (ox < minX || ox > maxX) continue;
      } else {
        const a = (minX - ox) / vx, b = (maxX - ox) / vx;
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      if (Math.abs(vy) < 1e-12) {
        if (oy < minY || oy > maxY) continue;
      } else {
        const a = (minY - oy) / vy, b = (maxY - oy) / vy;
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      if (Math.abs(vz) < 1e-12) {
        if (oz < minZ || oz > maxZ) continue;
      } else {
        const a = (minZ - oz) / vz, b = (maxZ - oz) / vz;
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      if (near > far || far < 0) continue;
      if (near === 0) {
        // The look-ahead target can start inside clearance padding while still
        // outside the actual wall. Allow a ray leaving that overlap, but retain
        // collision when it points through the wall instead.
        let solidNear = 0, solidFar = closest;
        if (Math.abs(vx) < 1e-12) {
          if (ox < min.x || ox > max.x) continue;
        } else {
          const a = (min.x - ox) / vx, b = (max.x - ox) / vx;
          solidNear = Math.max(solidNear, Math.min(a, b)); solidFar = Math.min(solidFar, Math.max(a, b));
        }
        if (Math.abs(vy) < 1e-12) {
          if (oy < min.y || oy > max.y) continue;
        } else {
          const a = (min.y - oy) / vy, b = (max.y - oy) / vy;
          solidNear = Math.max(solidNear, Math.min(a, b)); solidFar = Math.min(solidFar, Math.max(a, b));
        }
        if (Math.abs(vz) < 1e-12) {
          if (oz < min.z || oz > max.z) continue;
        } else {
          const a = (min.z - oz) / vz, b = (max.z - oz) / vz;
          solidNear = Math.max(solidNear, Math.min(a, b)); solidFar = Math.min(solidFar, Math.max(a, b));
        }
        if (solidNear > solidFar || solidFar < 0) continue;
      }
      closest = Math.min(closest, Math.max(sightline ? 0 : minDistance, near));
    }
    return closest;
  }

  /** Check a standing capsule from its supplied feet position. Unlike camera
   * rays, occupancy never ignores a volume containing the player. A caller may
   * lift the supplied feet above known walkable low platforms before querying.
   */
  function canOccupy(position, normal, options) {
    const height = options?.height ?? 1.9;
    const radius = options?.radius ?? 0.32;
    const normalLength = normal.length();
    if (!Number.isFinite(height) || !Number.isFinite(radius) || radius < 0 || height < radius * 2
      || !Number.isFinite(normalLength) || normalLength < 1e-10
      || !Number.isFinite(position.x + position.y + position.z)) return false;
    const nx = normal.x / normalLength, ny = normal.y / normalLength, nz = normal.z / normalLength;
    const fx = position.x + nx * radius;
    const fy = position.y + ny * radius;
    const fz = position.z + nz * radius;
    const span = height - 2 * radius;
    for (const box of colliders) {
      const cx = box.centerX - fx, cy = box.centerY - fy, cz = box.centerZ - fz;
      const along = Math.max(0, Math.min(span, cx * nx + cy * ny + cz * nz));
      const sx = cx - nx * along, sy = cy - ny * along, sz = cz - nz * along;
      const broadRadius = box.worldRadius + radius;
      if (sx * sx + sy * sy + sz * sz >= broadRadius * broadRadius) continue;

      const e = box.inverse;
      const ox = e[0] * fx + e[4] * fy + e[8] * fz + e[12];
      const oy = e[1] * fx + e[5] * fy + e[9] * fz + e[13];
      const oz = e[2] * fx + e[6] * fy + e[10] * fz + e[14];
      const vx = e[0] * nx + e[4] * ny + e[8] * nz;
      const vy = e[1] * nx + e[5] * ny + e[9] * nz;
      const vz = e[2] * nx + e[6] * ny + e[10] * nz;
      const { min, max } = box.bounds;
      const minX = min.x - radius * box.inverseScaleX, maxX = max.x + radius * box.inverseScaleX;
      const minY = min.y - radius * box.inverseScaleY, maxY = max.y + radius * box.inverseScaleY;
      const minZ = min.z - radius * box.inverseScaleZ, maxZ = max.z + radius * box.inverseScaleZ;
      if (span < 1e-10) {
        if (ox > minX && ox < maxX && oy > minY && oy < maxY && oz > minZ && oz < maxZ) return false;
        continue;
      }
      let near = 0, far = span;
      if (Math.abs(vx) < 1e-12) {
        if (ox <= minX || ox >= maxX) continue;
      } else {
        const a = (minX - ox) / vx, b = (maxX - ox) / vx;
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      if (Math.abs(vy) < 1e-12) {
        if (oy <= minY || oy >= maxY) continue;
      } else {
        const a = (minY - oy) / vy, b = (maxY - oy) / vy;
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      if (Math.abs(vz) < 1e-12) {
        if (oz <= minZ || oz >= maxZ) continue;
      } else {
        const a = (minZ - oz) / vz, b = (maxZ - oz) / vz;
        near = Math.max(near, Math.min(a, b)); far = Math.min(far, Math.max(a, b));
      }
      // Touching a floor or facade is allowed; a nonzero interval is penetration.
      if (far - near > 1e-8) return false;
    }
    return true;
  }

  // A visibility ray has no camera-radius padding. In particular, touching the
  // deck at its endpoint is safe while a railing in front of a shin is not.
  const constrainSightline = (focus, direction, distance) => constrainDistance(focus, direction, distance, true);
  // A camera search casts many short rays around one actor. Filter once for
  // that search so fine railings and posts need not rescan the whole island.
  // This returns a separate query; navigation and other cameras stay unchanged.
  function querySphere(origin, radius) {
    const candidates = colliders.filter(box => {
      const dx = box.centerX - origin.x, dy = box.centerY - origin.y, dz = box.centerZ - origin.z;
      const reach = box.worldRadius + padding + radius;
      return dx * dx + dy * dy + dz * dz <= reach * reach;
    });
    return {
      constrainDistance: (focus, direction, distance) => constrainDistance(focus, direction, distance, false, candidates),
      constrainSightline: (focus, direction, distance) => constrainDistance(focus, direction, distance, true, candidates),
      count: candidates.length,
    };
  }
  return { constrainDistance, constrainSightline, canOccupy, querySphere, count: colliders.length };
}
