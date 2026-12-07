const TAU = Math.PI * 2;
const clamp01 = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const mix = (a, b, t) => a + (b - a) * t;

// The keys describe one foot, from heel contact through the planted step and
// recovery to its next contact. The other foot is half a cycle behind it.
const HIP = [[0, -.43], [.16, -.27], [.42, .15], [.60, .39], [.76, .02], [1, -.43]];
const KNEE = [[0, .055], [.12, .13], [.38, .045], [.54, .07], [.60, .20], [.76, 1.02], [.88, .56], [1, .055]];
const SOLE_PITCH = [[0, -.15], [.10, 0], [.42, 0], [.60, .25], [.77, .06], [.92, -.12], [1, -.15]];

function sampleKeys(keys, fraction) {
  for (let index = 1; index < keys.length; index++) {
    const [end, value] = keys[index];
    if (fraction <= end) {
      const [start, previous] = keys[index - 1];
      const t = (fraction - start) / (end - start);
      return mix(previous, value, t * t * (3 - 2 * t));
    }
  }
  return keys.at(-1)[1];
}

/** Local +Z is forward. Positive hip X rotation moves a foot backward;
 * positive knee X rotation folds the shin behind the thigh. All rotations
 * are absolute pose values, so stopping or changing an outfit cannot drift.
 *
 * `phase` is an unbounded cycle angle in radians, `strength` is 0..1. A zero
 * strength returns the same relaxed stance for every phase. Ground contact
 * is still resolved against the dressed character's actual shoe vertices.
 */
export function sampleCharacterGait(phase, strength) {
  const amount = clamp01(strength);
  const angle = amount > 0 && Number.isFinite(phase) ? ((phase % TAU) + TAU) % TAU : 0;
  const body = {
    x: -.018 * amount,
    y: .025 * Math.cos(angle) * amount,
    z: mix(.009, .016 * Math.sin(angle), amount),
  };
  const legs = [0, 1].map(index => {
    const side = index === 0 ? -1 : 1;
    const footPhase = (angle / TAU + index * .5) % 1;
    const hip = mix(index === 0 ? -.028 : -.012, sampleKeys(HIP, footPhase), amount);
    const knee = mix(index === 0 ? .055 : .085, sampleKeys(KNEE, footPhase), amount);
    const solePitch = sampleKeys(SOLE_PITCH, footPhase) * amount;
    const armAngle = angle + index * Math.PI - .18;
    const arm = mix(index === 0 ? -.105 : -.055, -.07 + .30 * Math.cos(armAngle), amount);
    return {
      phase: footPhase,
      stance: footPhase <= .60,
      hip,
      knee,
      // Cancel the thigh, shin and slight body lean before articulating the
      // heel/toe. The old fixed multiplier tilted the entire shoe into a ski.
      foot: solePitch - hip - knee - body.x,
      solePitch,
      roll: side * .012,
      arm,
      armYaw: -side * .045,
      armRoll: side * mix(index === 0 ? .065 : .045, .05, amount),
      elbow: -(index === 0 ? .23 : .28) - Math.max(0, -Math.cos(armAngle)) * .20 * amount,
    };
  });
  return {
    body,
    head: { x: .008 * amount, y: -body.y * .55, z: -body.z * .50 },
    bag: { x: .018 * amount * Math.sin(angle * 2 - .35), z: -.025 * Math.sin(angle - .22) * amount },
    legs,
  };
}
