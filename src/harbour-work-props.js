import * as THREE from 'three';
import { createToonMaterial } from './toon-style.js';

/** Authored activity props around the existing post counter, in its local frame.
 * Blank ticket stock is scenery, never a duplicate of a quest letter. */
export function createHarbourWorkProps() {
  const root = new THREE.Group();
  root.name = 'harbour-work-props';
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const wood = createToonMaterial({ color: '#9a7750', surface: 'wood' });
  const endgrain = createToonMaterial({ color: '#715f48', surface: 'wood' });
  const paper = createToonMaterial({ color: '#e7dfc8', surface: 'paper' });
  const brass = createToonMaterial({ color: '#9e9064', surface: 'soft' });
  const rope = createToonMaterial({ color: '#b8a077', surface: 'cloth' });
  function box(name, material, position, scale) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name; mesh.position.set(...position); mesh.scale.set(...scale);
    mesh.castShadow = true; mesh.receiveShadow = true;
    root.add(mesh);
    return mesh;
  }
  // A shallow tray with an actual lip, paper stock and spring ticket clip.
  box('ticket-tray-base', wood, [-.21,.548,.09], [.27,.025,.23]);
  for (const side of [-1,1]) {
    box('ticket-tray-side', endgrain, [-.21+side*.136,.569,.09], [.016,.055,.25]);
    box('ticket-tray-end', wood, [-.21,.569,.09+side*.12], [.28,.055,.015]);
  }
  for (let index=0;index<4;index++) {
    const ticket=box('blank-ticket-stock', paper, [-.21+index*.004,.568+index*.008,.09], [.20,.007,.13]);
    ticket.rotation.y=index*.025;
  }
  box('ticket-clip', brass, [-.21,.608,.045], [.07,.016,.035]);
  // Rope stays on the rear of the counter, clear of the letter hand-off area.
  const coilGeometry=new THREE.TorusGeometry(.075,.012,5,20);
  for(let index=0;index<3;index++) {
    const coil=new THREE.Mesh(coilGeometry,rope);
    coil.name='mooring-rope-coil'; coil.rotation.x=Math.PI/2;
    coil.position.set(.19,.55+index*.017,-.15); coil.castShadow=true;
    root.add(coil);
  }
  const end=new THREE.CatmullRomCurve3([
    new THREE.Vector3(.24,.56,-.11),new THREE.Vector3(.30,.55,-.02),
    new THREE.Vector3(.31,.53,.15),new THREE.Vector3(.32,.38,.27),
  ]);
  const loose=new THREE.Mesh(new THREE.TubeGeometry(end,12,.009,5,false),rope);
  loose.name='mooring-rope-end'; loose.castShadow=true; root.add(loose);
  // Slatted cargo crate occupies the space beneath the existing counter.
  box('cargo-crate-floor',endgrain,[.05,.046,0],[.46,.04,.34]);
  for(const side of [-1,1]) for(let row=0;row<3;row++) {
    box('cargo-crate-slat',wood,[.05,.085+row*.075,side*.17],[.47,.055,.026]);
    box('cargo-crate-end',endgrain,[.05+side*.23,.085+row*.075,0],[.026,.055,.32]);
  }
  // The small waiting seat sits behind the work counter, away from the path.
  for(const x of [-.25,.25]) box('waiting-bench-leg',endgrain,[x,.115,-.64],[.055,.23,.23]);
  for(const z of [-.70,-.61]) box('waiting-bench-seat',wood,[0,.245,z],[.66,.055,.075]);
  root.userData.activityAnchors = {
    ticketTray: new THREE.Vector3(-.21,.61,.09),
    waitingSeat: new THREE.Vector3(0,.28,-.65),
  };
  return root;
}
