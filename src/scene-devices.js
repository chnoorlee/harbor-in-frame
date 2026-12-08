import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createToonMaterial } from './toon-style.js';

const INK = '#33413b';
const PAPER = '#eddbac';
const PHASES = new Set(['sealed', 'active', 'ready', 'complete']);
const CHANNEL_ANGLE = channel => (2 - channel) * Math.PI / 5;

// Labels belong to the objects, so clues remain present after a dialogue closes.
// The fallback also lets geometry/state tests run without a browser or WebGL.
function labelMaterial(lines, { paper = PAPER, ink = INK, size = 512 } = {}) {
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  const context = canvas?.getContext?.('2d');
  if (!context) return new THREE.MeshBasicMaterial({ color: paper, side: THREE.DoubleSide });
  canvas.width = size;
  canvas.height = 256;
  context.fillStyle = paper;
  context.fillRect(0, 0, size, 256);
  context.strokeStyle = ink;
  context.lineWidth = 5;
  context.strokeRect(13, 13, size - 26, 230);
  context.fillStyle = ink;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  lines.forEach((line, i) => {
    context.font = `bold ${lines.length === 1 ? 103 : 72}px "Microsoft JhengHei", "PingFang TC", sans-serif`;
    context.fillText(line, size / 2, 128 + (i - (lines.length - 1) / 2) * 92, size - 35);
  });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, toneMapped: false });
}

function mesh(parent, geometry, material, position, name) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  if (name) object.name = name;
  parent.add(object);
  return object;
}

function block(parent, material, position, size, name) {
  return mesh(parent, new THREE.BoxGeometry(...size), material, position, name);
}

function label(parent, material, position, width, height, name) {
  const object = mesh(parent, new THREE.PlaneGeometry(width, height), material, position, name);
  object.castShadow = false;
  object.receiveShadow = false;
  return object;
}

function envelope(parent, materials, position, name) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(...position);
  group.rotation.z = -.09;
  parent.add(group);
  block(group, materials.blue, [0, 0, 0], [.135, .084, .012]);
  // Two diagonal folds and an actual red thread keep this legible without text.
  for (const sign of [-1, 1]) {
    const fold = block(group, materials.ink, [sign * .029, .013, .007], [.073, .003, .002]);
    fold.rotation.z = sign * .51;
  }
  block(group, materials.red, [0, 0, .009], [.008, .088, .004]);
  block(group, materials.red, [0, -.01, .011], [.138, .005, .003]);
  group.visible = false;
  return group;
}

function mount(scene, id, anchor, groundRadius) {
  const normal = anchor.normal.clone().normalize();
  if (!normal.lengthSq()) throw new Error(`Missing surface normal for ${id}`);
  const forward = anchor.forward.clone().addScaledVector(normal, -anchor.forward.dot(normal));
  if (forward.lengthSq() < 1e-8) {
    forward.set(Math.abs(normal.y) < .9 ? 0 : 1, Math.abs(normal.y) < .9 ? 1 : 0, 0);
    forward.addScaledVector(normal, -forward.dot(normal));
  }
  forward.normalize();
  const right = new THREE.Vector3().crossVectors(normal, forward).normalize();
  const root = new THREE.Group();
  root.name = id;
  root.userData.deviceId = id;
  root.userData.cameraObstacle = false;
  const radius = typeof groundRadius === 'function' ? groundRadius(normal) : groundRadius;
  if (!Number.isFinite(radius)) throw new Error(`Invalid ground radius for ${id}`);
  root.position.copy(normal).multiplyScalar(radius);
  root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, normal, forward));
  scene.add(root);
  return { root, normal };
}

function makeRadio(root, m) {
  block(root, m.green, [0, .12, 0], [.045, .24, .045]);
  block(root, m.ink, [0, .013, 0], [.19, .026, .15]);
  block(root, m.cream, [0, .265, 0], [.32, .025, .19]);
  mesh(root, new RoundedBoxGeometry(.29, .166, .12, 2, .012), m.green, [0, .362, 0]);
  block(root, m.cream, [0, .362, .062], [.264, .14, .007]);
  block(root, m.green, [0, .455, 0], [.144, .013, .026]);
  for (const x of [-.066, .066]) block(root, m.green, [x, .441, 0], [.013, .032, .026]);
  const antenna = mesh(root, new THREE.CylinderGeometry(.003, .003, .13, 6), m.ink, [-.112, .485, -.03]);
  antenna.rotation.z = .16;
  for (let i = 0; i < 5; i++) block(root, m.ink, [-.068, .325 + i * .017, .069], [.078, .005, .003]);
  const dial = new THREE.Group();
  dial.name = 'radio-dial';
  dial.position.set(.066, .348, .076);
  root.add(dial);
  const knob = mesh(dial, new THREE.CylinderGeometry(.031, .031, .022, 12), m.green, [0, 0, 0]);
  knob.rotation.x = Math.PI / 2;
  const contact = new THREE.Object3D();
  contact.name = 'radio-hand-contact';
  contact.position.set(0, 0, .014);
  dial.add(contact);
  block(dial, m.cream, [0, .018, .013], [.005, .016, .003]);
  // Five fixed marks stay put while the dial pointer and receiving needle move.
  for (let channel = 0; channel < 5; channel++) {
    const angle = CHANNEL_ANGLE(channel);
    const tick = block(root, m.ink,
      [.066 - Math.sin(angle) * .043, .348 + Math.cos(angle) * .043, .068], [.003, .007, .003]);
    tick.rotation.z = angle;
  }
  label(root, labelMaterial(['0  1  2  3  4']), [.066, .411, .069], .117, .025, 'radio-channels');
  block(root, m.ink, [.055, .299, .069], [.091, .018, .003]);
  const needle = block(root, m.brass, [.055, .299, .073], [.002, .014, .002], 'radio-needle');
  const signal = label(root, labelMaterial(['—']), [-.076, .412, .071], .063, .025, 'radio-signal');
  const lamp = mesh(root, new THREE.SphereGeometry(.009, 8, 6), m.lamp, [.116, .411, .072], 'radio-lamp');
  block(root, m.green, [-.245, .205, -.007], [.019, .41, .025]);
  label(root, labelMaterial(['船務台', '頻道 2']), [-.245, .414, .013], .172, .103, 'radio-channel-clue');
  const reservation = new THREE.Group();
  reservation.name = 'radio-reservation';
  reservation.position.set(-.245, .31, .02);
  root.add(reservation);
  label(reservation, labelMaterial(['留位 ✓'], { paper: '#b6c8aa' }), [0, 0, 0], .152, .059);
  const slip = envelope(reservation, m, [0, -.069, .006], 'radio-reservation-envelope');
  slip.visible = true;
  reservation.visible = false;
  return { dial, needle, signal, lamp, reservation, contact };
}

function makeBell(root, m) {
  block(root, m.ink, [0, .012, 0], [.17, .024, .13]);
  block(root, m.green, [0, .243, 0], [.035, .486, .035]);
  block(root, m.green, [.035, .487, .022], [.12, .022, .078]);
  const pivot = new THREE.Group();
  pivot.name = 'bell-pivot';
  pivot.position.set(.052, .474, .041);
  root.add(pivot);
  const dome = new THREE.LatheGeometry([
    new THREE.Vector2(0, 0), new THREE.Vector2(.018, -.004),
    new THREE.Vector2(.03, -.02), new THREE.Vector2(.038, -.047),
    new THREE.Vector2(.065, -.066), new THREE.Vector2(.065, -.075),
    new THREE.Vector2(.057, -.075), new THREE.Vector2(.027, -.027),
    new THREE.Vector2(0, -.022),
  ], 16);
  mesh(pivot, dome, m.brass, [0, 0, 0]);
  const rim = mesh(pivot, new THREE.TorusGeometry(.062, .005, 6, 16), m.cream, [0, -.071, 0]);
  rim.rotation.x = Math.PI / 2;
  const striker = new THREE.Group();
  striker.name = 'bell-striker';
  striker.position.y = -.015;
  pivot.add(striker);
  block(striker, m.ink, [0, -.034, 0], [.005, .068, .005]);
  mesh(striker, new THREE.SphereGeometry(.012, 8, 6), m.ink, [0, -.065, 0]);
  const pull = block(striker, m.red, [0, -.106, 0], [.006, .06, .006]);
  pull.name = 'bell-pull-handle';
  pull.rotation.z = -.07;
  const contact = new THREE.Object3D();
  contact.name = 'bell-hand-contact';
  contact.position.set(0, -.012, .005);
  pull.add(contact);
  label(root, labelMaterial(['叮  叮', '· · ·'], { paper: '#d3bb87' }), [-.107, .282, .03], .145, .105, 'bell-ticket-clue');
  block(root, m.cream, [-.107, .337, .028], [.018, .015, .004]);
  const status = label(root, labelMaterial(['—']), [0, .178, .024], .081, .043, 'bell-signal');
  const pulse = new THREE.Group();
  pulse.name = 'bell-pulse';
  pulse.position.set(.052, .427, .041);
  const pulseMaterial = new THREE.MeshBasicMaterial({ color: '#f4dc9a', transparent: true, opacity: 0, depthWrite: false });
  for (const sign of [-1, 1]) {
    const arc = mesh(pulse, new THREE.TorusGeometry(.093, .004, 4, 18, Math.PI * .63), pulseMaterial, [0, 0, .009]);
    arc.rotation.z = sign < 0 ? Math.PI * .68 : -Math.PI * .32;
    arc.castShadow = false;
  }
  root.add(pulse);
  pulse.visible = false;
  const letter = envelope(root, m, [.105, .164, .039], 'bell-envelope');
  return { pivot, striker, pulse, pulseMaterial, status, letter, contact };
}

/** Physical, locally animated story props. All quest progression stays in story state. */
export function createStoryDevices(scene, { groundRadius, anchors }) {
  const make = color => createToonMaterial({ color });
  const m = {
    ink: make(INK), green: make('#52776a'), cream: make(PAPER),
    brass: make('#caa75e'), blue: make('#7098a2'), red: make('#a65b48'),
    lamp: createToonMaterial({ color: '#807f67', emissive: '#000000' }),
  };
  const radioMount = mount(scene, 'pier-radio', anchors.pier, groundRadius);
  const bellMount = mount(scene, 'tram-bell', anchors.tram, groundRadius);
  const radio = makeRadio(radioMount.root, m);
  const bell = makeBell(bellMount.root, m);
  const statusMaterials = Object.fromEntries(Object.entries({ sealed: '—', active: '· · ·', ready: '✓', complete: '✓' })
    .map(([phase, symbol]) => [phase, labelMaterial([symbol])]));
  let state = { pier: { phase: 'sealed', channel: 0 }, tram: { phase: 'sealed' } };
  let dialTarget = CHANNEL_ANGLE(0);
  let ringAge = Infinity;
  let radioAge = Infinity;
  let completeAge = Infinity;

  const items = [
    { id: 'pier-radio', quest: 'pier', ...radioMount, contact: radio.contact, label: '碼頭對講機', height: .365 },
    { id: 'tram-bell', quest: 'tram', ...bellMount, contact: bell.contact, label: '舊電車鈴', height: .425 },
  ].map(({ height, ...item }) => {
    item.root.traverse(object => { object.userData.cameraObstacle = false; });
    item.root.updateMatrixWorld(true);
    return { ...item, focus: item.root.localToWorld(new THREE.Vector3(0, height, .04)) };
  });

  function setState(progress = {}) {
    for (const quest of ['pier', 'tram']) {
      const incoming = progress[quest];
      if (!incoming) continue;
      const phase = PHASES.has(incoming.phase) ? incoming.phase : state[quest].phase;
      state[quest] = { ...state[quest], phase };
      if (quest === 'pier' && Number.isFinite(incoming.channel)) {
        state.pier.channel = THREE.MathUtils.clamp(Math.round(incoming.channel), 0, 4);
      }
    }
    dialTarget = CHANNEL_ANGLE(state.pier.channel);
    radio.signal.material = statusMaterials[state.pier.phase];
    radio.reservation.visible = state.pier.phase === 'complete';
    bell.status.material = statusMaterials[state.tram.phase];
    bell.letter.visible = state.tram.phase === 'complete';
    const connected = state.pier.phase === 'ready' || state.pier.phase === 'complete';
    m.lamp.color.set(connected ? '#e4c475' : state.pier.phase === 'active' ? '#a9b88a' : '#807f67');
    m.lamp.emissive.set(connected ? '#674b1a' : '#000000');
    radioMount.root.userData.storyState = { ...state.pier };
    bellMount.root.userData.storyState = { ...state.tram };
  }

  function trigger(quest, event) {
    if (quest === 'pier' && ['tune', 'receive', 'complete'].includes(event)) radioAge = 0;
    if (quest === 'tram' && event === 'strike') ringAge = 0;
    if (quest === 'tram' && event === 'complete') completeAge = 0;
  }

  function update(delta, { motion = true } = {}) {
    const dt = Number.isFinite(delta) ? THREE.MathUtils.clamp(delta, 0, .25) : 0;
    radioAge += dt;
    ringAge += dt;
    completeAge += dt;
    radio.dial.rotation.z = motion
      ? THREE.MathUtils.damp(radio.dial.rotation.z, dialTarget, 18, dt) : dialTarget;
    radio.needle.position.x = .026 + state.pier.channel * .0145;
    radio.needle.rotation.z = motion && radioAge < .55 ? Math.sin(radioAge * 43) * .23 * Math.exp(-radioAge * 7) : 0;
    const ringing = ringAge < 1.3;
    bell.pivot.rotation.z = motion && ringing ? Math.sin(ringAge * 25) * .25 * Math.exp(-ringAge * 3.4) : 0;
    bell.striker.rotation.z = motion && ringing ? -Math.sin(ringAge * 30) * .36 * Math.exp(-ringAge * 3.8) : 0;
    bell.pulse.visible = ringAge < .65;
    bell.pulse.scale.setScalar(motion ? 1 + Math.min(ringAge, .65) * .85 : 1);
    bell.pulseMaterial.opacity = bell.pulse.visible ? (motion ? .8 * (1 - ringAge / .65) : .65) : 0;
    bell.letter.rotation.z = -.09 + (motion && completeAge < 1 ? Math.sin(completeAge * 7) * .08 * (1 - completeAge) : 0);
  }

  setState();
  update(0, { motion: false });
  return { items, setState, trigger, update };
}
