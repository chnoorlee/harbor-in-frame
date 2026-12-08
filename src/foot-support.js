import { Matrix3, Matrix4, Quaternion, Vector3 } from 'three';

const TAU = Math.PI * 2;
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const finiteVector = value => value?.isVector3 && Number.isFinite(value.x + value.y + value.z);
const damping = (from, to, rate, delta) => to + (from - to) * Math.exp(-rate * delta);

/**
 * Per-actor, per-foot support. Inputs/outputs are world-space sole centres, not
 * ankles. Call after the uncorrected skeletal pose and its world matrices, then
 * apply the returned IK targets and update matrices before measure().
 *
 * querySurface(point, radialUp, footIndex) -> {point, normal, supportId?, matrixWorld?}.
 * For a moving support, matrixWorld is required at touchdown; resolveSupport(id)
 * returns its CURRENT matrix (or {matrixWorld}), and null when it is gone.
 * Static ground needs neither supportId nor matrixWorld. No world-Y assumption.
 */
export function createFootSupport({ legReach = .28, maxAnchorDistance = legReach * .66,
  maxStepHeight = legReach * .42, turnRelease = .78, blendIn = 34, blendOut = 22,
  maxPelvisDrop = legReach * .12, maxPelvisRise = legReach * .07,
  resolveSupport = () => null } = {}) {
  const inverse = new Matrix4(), normals = new Matrix3(), transport = new Quaternion();
  const up = new Vector3(), facing = new Vector3(), offset = new Vector3(), transportedHeading = new Vector3();
  const feet = [0, 1].map(index => ({
    index, target: new Vector3(), normal: new Vector3(), weight: 0,
    lockWeight: 0, phase: 0, stance: false, contact: false, mode: 'free', reason: null,
    anchor: new Vector3(), anchorNormal: new Vector3(), anchorHeading: new Vector3(),
    localPoint: new Vector3(), localNormal: new Vector3(), localHeading: new Vector3(), supportId: null,
    actual: new Vector3(), measured: false, stableSupport: false, totalDrift: 0,
    hasAnchor: false, releaseTime: 0, age: 0, drift: null, maxDrift: 0, samples: 0,
  }));
  const result = { feet, pelvisOffset: 0, state: 'idle' };
  let alternatingFoot = 0;

  function release(foot, reason) {
    if (!foot.hasAnchor || foot.mode === 'releasing') return;
    foot.mode = 'releasing';
    foot.reason = reason;
    foot.releaseTime = 0;
  }

  function plant(foot, surface) {
    foot.anchor.copy(surface.point);
    foot.anchorNormal.copy(surface.normal).normalize();
    foot.anchorHeading.copy(facing);
    foot.supportId = surface.supportId ?? null;
    if (foot.supportId !== null) {
      if (!surface.matrixWorld?.isMatrix4 || !surface.matrixWorld.elements.every(Number.isFinite)
        || Math.abs(surface.matrixWorld.determinant()) < 1e-10) return false;
      inverse.copy(surface.matrixWorld).invert();
      foot.localPoint.copy(surface.point).applyMatrix4(inverse);
      foot.localNormal.copy(foot.anchorNormal).applyMatrix3(normals.getNormalMatrix(inverse)).normalize();
      foot.localHeading.copy(facing).transformDirection(inverse);
    }
    foot.hasAnchor = true;
    foot.mode = 'planted';
    foot.reason = null;
    foot.age = 0;
    foot.drift = null;
    return true;
  }

  function restoreMovingSupport(foot) {
    if (!foot.hasAnchor || foot.supportId === null) return true;
    const resolved = resolveSupport(foot.supportId);
    const matrix = resolved?.isMatrix4 ? resolved : resolved?.matrixWorld;
    if (!matrix?.isMatrix4 || !matrix.elements.every(Number.isFinite) || Math.abs(matrix.determinant()) < 1e-10) return false;
    foot.anchor.copy(foot.localPoint).applyMatrix4(matrix);
    foot.anchorNormal.copy(foot.localNormal).applyMatrix3(normals.getNormalMatrix(matrix)).normalize();
    foot.anchorHeading.copy(foot.localHeading).transformDirection(matrix);
    return true;
  }

  function reset() {
    result.pelvisOffset = 0;
    result.state = 'idle';
    alternatingFoot = 0;
    for (const foot of feet) {
      foot.hasAnchor = foot.contact = foot.stance = false;
      foot.mode = 'free'; foot.reason = null; foot.supportId = null;
      foot.weight = foot.lockWeight = foot.age = foot.releaseTime = foot.maxDrift = foot.samples = 0;
      foot.drift = null;
      foot.measured = foot.stableSupport = false; foot.totalDrift = 0;
    }
  }

  function update({ feet: contacts, normal, heading, phase = 0, strength = 0, run = 0,
    delta = 0, speed = 0, angularSpeed = 0, active = true, grounded = true, interacting = false,
    hips = null, querySurface, canReach } = {}) {
    const dt = Number.isFinite(delta) ? clamp(delta, 0, .25) : 0;
    if (!Array.isArray(contacts) || contacts.length !== 2 || !contacts.every(finiteVector)
      || !finiteVector(normal) || normal.lengthSq() < .1) {
      reset();
      return result;
    }
    up.copy(normal).normalize();
    if (finiteVector(heading)) facing.copy(heading).addScaledVector(up, -heading.dot(up));
    else facing.set(1, 0, 0).addScaledVector(up, -up.x);
    if (facing.lengthSq() < 1e-8) facing.set(0, 0, 1).addScaledVector(up, -up.z);
    facing.normalize();
    const moving = active && grounded && Number.isFinite(speed) && speed > .005;
    const turning = active && grounded && !moving && Number.isFinite(angularSpeed) && Math.abs(angularSpeed) > .45;
    const cycling = moving || turning;
    const cycle = Number.isFinite(phase) ? ((phase / TAU % 1) + 1) % 1 : 0;
    const stanceFraction = .52 - .02 * clamp(Number.isFinite(run) ? run : 0, 0, 1);
    result.state = interacting ? 'interact' : !grounded ? 'airborne' : moving ? 'walking' : turning ? 'turning' : 'standing';
    const surfaceReasons = [null, null];
    const surfaces = contacts.map((point, index) => {
      const surface = querySurface?.(point, up, index);
      const valid = surface && finiteVector(surface.point) && finiteVector(surface.normal)
        && surface.normal.lengthSq() > .1 && surface.normal.clone().normalize().dot(up) > .25
        && Math.abs(offset.subVectors(surface.point, point).dot(up)) <= maxStepHeight;
      if (valid && canReach?.(surface.point, surface.normal, index) === false) {
        surfaceReasons[index] = 'leg-reach'; return null;
      }
      return valid ? surface : null;
    });
    const releaseCandidates = [];
    for (const foot of feet) {
      foot.phase = (cycle + foot.index * .5) % 1;
      // At rest both feet may support the body; moving feet release on their
      // own phase, never on a shared timer or the other actor's clock.
      foot.stance = grounded && (!cycling || foot.phase <= stanceFraction);
      const surface = surfaces[foot.index];
      if (!grounded) release(foot, 'airborne');
      else if (!restoreMovingSupport(foot)) release(foot, 'support-lost');
      else if (!foot.stance) release(foot, 'swing');
      else if (!surface) release(foot, surfaceReasons[foot.index] ?? 'no-surface');
      else if (foot.hasAnchor && foot.mode === 'planted') {
        transport.setFromUnitVectors(foot.anchorNormal, up);
        transportedHeading.copy(foot.anchorHeading).applyQuaternion(transport).normalize();
        const angle = Math.acos(clamp(transportedHeading.dot(facing), -1, 1));
        const error = foot.anchor.distanceTo(contacts[foot.index]);
        const overReach = canReach?.(foot.anchor, foot.anchorNormal, foot.index) === false
          || (finiteVector(hips?.[foot.index]) && foot.anchor.distanceTo(hips[foot.index]) > legReach * .985);
        // A swing on the other side cannot veto an unreachable planted leg.
        // Only optional turn replants alternate; reach recovery starts now.
        if (overReach || error > maxAnchorDistance) release(foot, overReach ? 'leg-reach' : 'stride-reach');
        else if (angle > turnRelease) releaseCandidates.push({ foot, error: error + angle * legReach, reason: 'turn' });
      }
    }
    // A sharp turn alternately replants the feet. Do not strand both ankles at
    // their old heading or unlock both support feet in the same standing frame.
    if (!feet.some(foot => foot.mode === 'releasing') && releaseCandidates.length) {
      releaseCandidates.sort((a, b) => b.error - a.error || (a.foot.index === alternatingFoot ? -1 : 1));
      release(releaseCandidates[0].foot, releaseCandidates[0].reason);
      alternatingFoot = 1 - releaseCandidates[0].foot.index;
    }
    let verticalCorrection = 0, plantedCount = 0;
    for (const foot of feet) {
      const point = contacts[foot.index], surface = surfaces[foot.index];
      if (foot.mode === 'releasing') {
        foot.releaseTime += dt;
        foot.lockWeight = damping(foot.lockWeight, 0, blendOut, dt);
        if (foot.lockWeight < .015 || foot.releaseTime > .24) {
          foot.lockWeight = 0; foot.hasAnchor = false; foot.supportId = null; foot.mode = 'free';
        }
      }
      if (!foot.hasAnchor && foot.stance && surface && foot.mode === 'free') plant(foot, surface);
      if (foot.mode === 'planted') {
        foot.age += dt;
        foot.lockWeight = damping(foot.lockWeight, 1, blendIn, dt);
        if (foot.lockWeight > .999) foot.lockWeight = 1;
      }
      foot.target.copy(point);
      foot.normal.copy(surface?.normal ?? up).normalize();
      // An unplanted recovering foot keeps its authored clearance; only lift
      // it when its own support query shows that it would penetrate a step.
      if (grounded && surface) {
        const penetration = offset.subVectors(surface.point, point).dot(foot.normal);
        if (penetration > 0) foot.target.addScaledVector(foot.normal, Math.min(maxStepHeight, penetration));
      }
      if (foot.hasAnchor) {
        foot.target.lerp(foot.anchor, foot.lockWeight);
        foot.normal.lerp(foot.anchorNormal, foot.lockWeight).normalize();
      }
      foot.weight = grounded && (surface || foot.hasAnchor) ? 1 : 0;
      foot.contact = foot.mode === 'planted' && foot.lockWeight > .95;
      foot.stableSupport = foot.contact && (!cycling || (foot.phase > .10 && foot.phase < stanceFraction - .10));
      if (foot.contact) {
        verticalCorrection += offset.subVectors(foot.target, point).dot(up);
        plantedCount++;
      }
      if (!foot.stableSupport) foot.drift = null;
    }
    const correction = plantedCount ? clamp(verticalCorrection / plantedCount, -maxPelvisDrop, maxPelvisRise) : 0;
    result.pelvisOffset = damping(result.pelvisOffset, correction, 15, dt);
    return result;
  }

  /** Actual rendered sole contacts after IK; anchor consistency is not a drift measurement. */
  function measure(actualContacts) {
    for (const foot of feet) {
      const actual = actualContacts?.[foot.index];
      foot.measured = finiteVector(actual);
      if (foot.measured) foot.actual.copy(actual);
      if (!foot.stableSupport || !foot.measured) { foot.drift = null; continue; }
      offset.subVectors(actual, foot.anchor);
      offset.addScaledVector(foot.anchorNormal, -offset.dot(foot.anchorNormal));
      foot.drift = offset.length();
      foot.maxDrift = Math.max(foot.maxDrift, foot.drift);
      foot.totalDrift += foot.drift;
      foot.samples++;
    }
  }

  function snapshot() {
    return { state: result.state, pelvisOffset: result.pelvisOffset,
      feet: feet.map(foot => ({ index: foot.index, phase: foot.phase, stance: foot.stance,
        mode: foot.mode, reason: foot.reason, lockWeight: foot.lockWeight, contact: foot.contact, stableSupport: foot.stableSupport,
        anchor: foot.hasAnchor ? foot.anchor.toArray() : null, normal: foot.normal.toArray(),
        target: foot.target.toArray(), supportId: foot.supportId, drift: foot.drift,
        actual: foot.measured ? foot.actual.toArray() : null, maxDrift: foot.maxDrift,
        meanDrift: foot.samples ? foot.totalDrift / foot.samples : null, measuredSamples: foot.samples })) };
  }
  return { update, measure, reset, snapshot, get result() { return result; } };
}
