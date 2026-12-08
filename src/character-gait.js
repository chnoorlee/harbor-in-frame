const TAU = Math.PI * 2;
const THIGH = .393, SHIN = .398;
const clamp01 = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => { const x = clamp01(t); return x * x * (3 - 2 * x); };

function lengths(options = {}) {
  return {
    thigh: Number.isFinite(options.thigh) && options.thigh > 0 ? options.thigh : THIGH,
    shin: Number.isFinite(options.shin) && options.shin > 0 ? options.shin : SHIN,
  };
}

function proportions(run, options = {}) {
  const { thigh, shin } = lengths(options);
  const ratio = (thigh + shin) / (THIGH + SHIN);
  const strideScale = Number.isFinite(options.strideScale) && options.strideScale > 0 ? options.strideScale : 1;
  return { reach: (options.reach ?? mix(.46, .54, run) * ratio) * strideScale,
    stance: mix(.52, .50, run), clearance: options.clearance ?? mix(.056, .095, run) * ratio };
}

/** Distance travelled during a complete left/right cycle, in authored model
 * units. The clock uses this same distance so planted shoes do not skate. */
export function characterStrideLength(strength = 1, run = 0, options = {}) {
  const { reach, stance } = proportions(clamp01(run), options);
  return 2 * reach * clamp01(strength) / stance;
}

function trajectory(fraction, reach, stance) {
  const distance = 2 * reach / stance;
  if (fraction <= stance) return reach - distance * fraction;
  // A Hermite recovery keeps the stance velocity at both ends. Unlike easing
  // every joint between pose keys, it never brakes the planted foot midstep.
  const u = (fraction - stance) / (1 - stance);
  const u2 = u * u, u3 = u2 * u;
  const tangent = -distance * (1 - stance);
  return (2 * u3 - 3 * u2 + 1) * -reach + (-2 * u3 + 3 * u2) * reach
    + (2 * u3 - 3 * u2 + u) * tangent;
}

function soleAngle(fraction, stance) {
  if (fraction < .10) return mix(-.12, 0, ease(fraction / .10));
  if (fraction < stance - .10) return 0;
  if (fraction <= stance) return .22 * ease((fraction - stance + .10) / .10);
  return mix(.22, -.12, ease((fraction - stance) / (1 - stance)));
}

/** Local +Z is forward. A positive hip X rotation moves the foot backward;
 * a positive knee X rotation folds the shin behind the thigh. Phase is the
 * complete cycle angle in radians; strength and the optional run blend are
 * 0..1. The model still resolves vertical contact from its actual shoe mesh. */
export function sampleCharacterGait(phase, strength, run = 0, options = {}) {
  const { thigh, shin } = lengths(options);
  const amount = clamp01(strength), running = clamp01(run) * amount;
  const angle = amount > 0 && Number.isFinite(phase) ? ((phase % TAU) + TAU) % TAU : 0;
  const { reach, stance, clearance } = proportions(running, options);
  const body = {
    x: -.022 * amount - .018 * running,
    y: .020 * Math.cos(angle) * amount,
    z: mix(.009, .012 * Math.sin(angle), amount),
  };
  const legs = [0, 1].map(index => {
    const side = index === 0 ? -1 : 1;
    const footPhase = (angle / TAU + index * .5) % 1;
    const supported = footPhase <= stance;
    const restHip = index === 0 ? -.028 : -.012, restKnee = index === 0 ? .055 : .085;
    const restingZ = -thigh * Math.sin(restHip) - shin * Math.sin(restHip + restKnee);
    const z = restingZ * (1 - amount) + trajectory(footPhase, reach * amount, stance);
    // A softly yielding support knee and a low recovery arc replace the old
    // high-knee kick. Solve both joints from the ankle path, not independent
    // angle curves that change the foot's speed in unpredictable ways.
    const plantedKnee = mix(restKnee, .075 + .07 * Math.sin(Math.PI * Math.min(footPhase, stance) / stance) ** 2, amount);
    const legLengthSquared = thigh ** 2 + shin ** 2 + 2 * thigh * shin * Math.cos(plantedKnee);
    const lift = supported ? 0 : clearance * amount * Math.sin(Math.PI * (footPhase - stance) / (1 - stance)) ** 2;
    const y = -Math.sqrt(Math.max(.01, legLengthSquared - z * z)) + lift;
    const cosine = Math.max(-1, Math.min(1, (y * y + z * z - thigh ** 2 - shin ** 2) / (2 * thigh * shin)));
    const knee = Math.acos(cosine);
    const hip = Math.atan2(-z, -y) - Math.atan2(shin * Math.sin(knee), thigh + shin * Math.cos(knee)) - body.x;
    const solePitch = soleAngle(footPhase, stance) * amount;
    const armAngle = angle + index * Math.PI - .24;
    return {
      phase: footPhase,
      stance: supported,
      ankle: { y, z },
      hip,
      knee,
      foot: solePitch - hip - knee - body.x,
      solePitch,
      roll: side * .010,
      arm: mix(index === 0 ? -.105 : -.055, -.075 + mix(.29, .39, running) * Math.cos(armAngle), amount),
      armYaw: -side * .035,
      armRoll: side * mix(index === 0 ? .065 : .045, .045, amount),
      elbow: -(index === 0 ? .23 : .28) - (.5 - .5 * Math.cos(armAngle)) * mix(.16, .28, running) * amount,
    };
  });
  return {
    body,
    // Apply only x/z to the body pivot; vertical shoe contact remains the
    // responsibility of the character's existing support-height solver.
    shift: { x: -.012 * Math.sin(angle) * amount, z: 0 },
    head: { x: .008 * amount, y: -body.y * .55, z: -body.z * .50 },
    bag: { x: .015 * amount * Math.sin(angle * 2 - .35), z: -.022 * Math.sin(angle - .22) * amount },
    legs,
  };
}
