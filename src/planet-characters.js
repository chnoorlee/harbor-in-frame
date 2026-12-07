import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createToonMaterial } from './toon-style.js';

// Shared geometry keeps the seven little puppets inexpensive to draw.
// Their original clothing colours remain the anchor for the new silhouettes.
export const castColors = [
  { variant: 'pier', coat: 0x365f63, hat: 0xf6ebc5, pants: 0x415359, skin: 0xc78962, accessory: 0xe0b965 },
  { variant: 'tram', coat: 0x5a7d4c, hat: 0x364f4a, pants: 0x3c4b46, skin: 0xe8ac76, accessory: 0xf0d570 },
  { variant: 'blue', coat: 0x537fa2, hat: 0xf1d98d, pants: 0x425b79, skin: 0xb4775a, accessory: 0xe7ecba },
  { variant: 'market', coat: 0xb35c62, hat: 0xd77571, pants: 0x4d6061, skin: 0xd8a274, accessory: 0xfddec3 },
  { variant: 'peak', coat: 0xf1d572, hat: 0x557c51, pants: 0x617a55, skin: 0xd19062, accessory: 0xf5e9b3 },
  { variant: 'lighthouse', coat: 0x6b8099, hat: 0xf5f2df, pants: 0x485268, skin: 0xda986b, accessory: 0xf0c654 },
];

export function makeCast() {
  const cube = new RoundedBoxGeometry(1, 1, 1, 1, 0.12);
  const round = new THREE.SphereGeometry(1, 12, 8);
  const cap = new THREE.CylinderGeometry(1, 1, 1, 14);
  const circle = new THREE.CircleGeometry(1, 20);
  const spectacles = new THREE.TorusGeometry(0.106, 0.014, 5, 14);
  const smile = new THREE.TorusGeometry(0.055, 0.011, 4, 10, Math.PI);
  const contactMaterial = new THREE.MeshBasicMaterial({ color: 0x163c3b, transparent: true, opacity: 0.22, depthWrite: false });
  const outlineMaterial = new THREE.MeshBasicMaterial({ color: 0x2a4140, side: THREE.BackSide });
  const materials = new Map();
  const ink = 0x293e3d;
  const cream = 0xffe9bf;
  const hair = 0x40504a;

  function piece(parent, geometry, color, size, position, outlined = false) {
    if (!materials.has(color)) materials.set(color, createToonMaterial({ color }));
    const mesh = new THREE.Mesh(geometry, materials.get(color));
    mesh.scale.set(...size);
    mesh.position.set(...position);
    mesh.castShadow = true;
    parent.add(mesh);
    if (outlined) {
      // A fine coloured ink edge, rather than a black outline around every detail.
      const outline = new THREE.Mesh(geometry, outlineMaterial);
      outline.scale.set(...size.map(axis => 1 + 0.012 / axis));
      mesh.add(outline);
    }
    return mesh;
  }

  return function character({ coat, hat, pants, skin, accessory, scale = 1, variant = '' }) {
    const postie = accessory === 'mail';
    const root = new THREE.Group();
    root.name = postie ? 'little-postie' : 'neighbour-' + variant;
    const body = new THREE.Group();
    const head = new THREE.Group();
    root.add(body);
    root.scale.setScalar(scale);
    body.add(head);
    const contact = new THREE.Mesh(circle, contactMaterial);
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = 0.035;
    contact.scale.set(0.47, 0.35, 1);
    root.add(contact);

    // A broad jacket and larger head make faces and gestures legible on the globe.
    piece(body, round, coat, [0.37, 0.39, 0.29], [0, 0.98, 0], true);
    piece(body, cube, pants, [0.49, 0.23, 0.38], [0, 0.66, 0]);
    piece(body, cube, cream, [0.14, 0.10, 0.043], [0, 1.27, 0.235]);
    piece(head, round, skin, [0.365, 0.37, 0.33], [0, 1.61, 0.025], true);
    for (const side of [-1, 1]) {
      piece(head, round, skin, [0.072, 0.10, 0.068], [side * 0.354, 1.60, 0.016]);
      piece(head, round, ink, [0.036, 0.050, 0.025], [side * 0.133, 1.64, 0.336]);
      piece(head, round, cream, [0.010, 0.014, 0.008], [side * 0.133 - 0.008, 1.657, 0.359]);
      piece(head, round, 0xd38b72, [0.065, 0.029, 0.013], [side * 0.236, 1.54, 0.285]);
      const brow = piece(head, cube, variant === 'pier' ? cream : hair, [0.083, 0.025, 0.025], [side * 0.13, 1.73, 0.329]);
      brow.rotation.z = side * -0.1;
    }
    piece(head, round, skin, [0.052, 0.048, 0.058], [0, 1.56, 0.36]);
    const mouth = piece(head, smile, ink, [1, 0.65, 1], [0, 1.485, 0.339]);
    mouth.rotation.z = Math.PI;

    if (variant === 'blue') {
      piece(head, round, hair, [0.37, 0.21, 0.32], [0, 1.83, -0.025], true);
      piece(head, round, hair, [0.18, 0.17, 0.16], [0.23, 1.84, -0.23]);
      for (const side of [-1, 1]) piece(head, spectacles, 0x9a653d, [1, 1, 1], [side * 0.135, 1.63, 0.37]);
      piece(head, cube, 0x9a653d, [0.07, 0.018, 0.018], [0, 1.64, 0.375]);
      for (let petal = 0; petal < 5; petal++) {
        const angle = petal * Math.PI * 0.4;
        piece(head, round, hat, [0.037, 0.045, 0.022], [0.27 + Math.cos(angle) * 0.045, 1.85 + Math.sin(angle) * 0.045, 0.225]);
      }
      piece(head, round, 0xb85e4a, [0.024, 0.026, 0.024], [0.27, 1.85, 0.244]);
    } else if (variant === 'market') {
      piece(head, round, hair, [0.37, 0.18, 0.32], [0, 1.85, -0.015], true);
      piece(head, cube, hat, [0.65, 0.075, 0.055], [0, 1.79, 0.27]);
      piece(head, round, hat, [0.09, 0.065, 0.07], [-0.32, 1.81, 0.13]);
    } else {
      piece(head, round, hat, [0.39, variant === 'lighthouse' ? 0.12 : 0.17, 0.35], [0, 1.88, -0.015], true);
      piece(head, cap, variant === 'lighthouse' ? 0x365a6d : hat, [0.38, 0.055, 0.34], [0, 1.825, 0.024]);
      if (variant !== 'lighthouse') {
        piece(head, cube, hat, [variant === 'peak' ? 0.75 : 0.46, 0.045, 0.23], [0, 1.805, 0.31], true);
      }
      if (postie || variant === 'tram' || variant === 'lighthouse') {
        piece(head, cube, cream, [0.14, 0.095, 0.025], [0, 1.89, 0.316]);
        piece(head, cube, postie ? 0xb94c41 : 0x987b45, [0.075, 0.017, 0.018], [0, 1.89, 0.333]);
      }
    }

    if (variant === 'pier') {
      for (const side of [-1, 1]) {
        const whisker = piece(head, round, cream, [0.092, 0.038, 0.033], [side * 0.064, 1.485, 0.339]);
        whisker.rotation.z = side * 0.2;
      }
      piece(body, cube, 0xe0b965, [0.17, 0.18, 0.06], [-0.13, 1.06, 0.273]);
      piece(body, cube, ink, [0.023, 0.12, 0.024], [-0.16, 1.20, 0.29]);
    } else if (variant === 'market') {
      piece(body, cube, 0xecd7b0, [0.42, 0.48, 0.06], [0, 0.92, 0.266]);
      for (const side of [-1, 1]) {
        const strap = piece(body, cube, cream, [0.055, 0.32, 0.035], [side * 0.15, 1.17, 0.25]);
        strap.rotation.z = side * -0.12;
      }
      piece(body, cube, 0xc99275, [0.24, 0.12, 0.025], [0, 0.81, 0.307]);
    } else if (variant === 'peak') {
      piece(body, cube, 0x637b51, [0.50, 0.50, 0.26], [0, 0.99, -0.28], true);
      piece(body, cube, 0xb9b685, [0.39, 0.12, 0.045], [0, 1.10, -0.424]);
      for (const side of [-1, 1]) piece(body, cube, 0x70805a, [0.07, 0.50, 0.04], [side * 0.24, 1.05, 0.23]);
    } else if (variant === 'lighthouse') {
      for (let band = 0; band < 3; band++) piece(body, cube, 0xe4debf, [0.48 - band * 0.025, 0.045, 0.037], [0, 0.91 + band * 0.11, 0.282]);
      piece(body, cube, 0x365a6d, [0.1, 0.17, 0.04], [0, 1.17, 0.28]);
    } else if (variant === 'tram') {
      piece(body, cube, 0xd4bb75, [0.13, 0.08, 0.03], [-0.16, 1.13, 0.274]);
      for (let button = 0; button < 3; button++) piece(body, round, cream, [0.022, 0.022, 0.016], [0, 0.89 + button * 0.13, 0.287]);
    }

    let satchel;
    if (postie) {
      const strap = piece(body, cube, 0x805633, [0.075, 0.70, 0.045], [0, 1.01, 0.285]);
      strap.rotation.z = -0.59;
      satchel = new THREE.Group();
      satchel.position.set(0.34, 0.77, 0.10);
      body.add(satchel);
      piece(satchel, cube, 0x99653e, [0.38, 0.35, 0.20], [0, 0, 0], true);
      piece(satchel, cube, cream, [0.27, 0.18, 0.035], [-0.02, 0.16, 0.012]);
      piece(satchel, cube, 0xb47d4d, [0.40, 0.11, 0.045], [0, 0.08, 0.108]);
      piece(satchel, cube, 0xe9c77d, [0.06, 0.075, 0.028], [0, 0.03, 0.137]);
      piece(satchel, cube, 0xc94c43, [0.047, 0.04, 0.008], [0.06, 0.19, 0.033]);
    }

    const legs = [];
    const arms = [];
    for (const side of [-1, 1]) {
      const leg = new THREE.Group();
      const arm = new THREE.Group();
      leg.position.set(side * 0.15, 0.64, 0);
      arm.position.set(side * 0.345, 1.15, 0);
      body.add(leg, arm);
      piece(leg, round, pants, [0.13, 0.23, 0.14], [0, -0.21, 0]);
      piece(leg, cube, cream, [0.19, 0.07, 0.22], [0, -0.39, 0.02]);
      piece(leg, round, ink, [0.155, 0.115, 0.215], [0, -0.51, 0.07], true);
      piece(leg, cube, 0xb8c1a9, [0.23, 0.035, 0.29], [0, -0.586, 0.078]);
      piece(arm, round, coat, [0.135, 0.23, 0.125], [side * 0.018, -0.15, 0]);
      piece(arm, cap, cream, [0.108, 0.065, 0.105], [side * 0.036, -0.31, 0.018]);
      piece(arm, round, skin, [0.113, 0.13, 0.117], [side * 0.045, -0.40, 0.04]);
      legs.push(leg);
      arms.push(arm);
    }

    function pose(step, idle) {
      body.position.y = Math.abs(step) * 0.11 + Math.abs(idle) * 0.10;
      body.rotation.z = step * 0.035;
      head.rotation.z = idle * 0.45;
      legs[0].rotation.x = step;
      legs[1].rotation.x = -step;
      arms[0].rotation.set(-step * 0.66 + idle * 1.8, 0, -0.15 - Math.abs(idle) * 1.8);
      arms[1].rotation.set(step * 0.66 - idle, 0, 0.15);
      if (satchel) satchel.rotation.z = step * -0.10;
    }

    pose(0, 0);
    return { root, pose };
  };
}
