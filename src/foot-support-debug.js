import { BufferGeometry, Float32BufferAttribute, Group, Line, LineBasicMaterial,
  Mesh, MeshBasicMaterial, SphereGeometry } from 'three';

/** Optional DEV overlay: cyan targets, green/orange anchors, and contact normals. */
export function createFootSupportDebug(scene) {
  const root = new Group();
  root.name = 'foot-support-debug';
  root.visible = false;
  root.userData.cameraObstacle = false;
  scene.add(root);
  const sphere = new SphereGeometry(.013, 6, 4);
  const materials = [0x57dfd4, 0x74dd7a, 0xffad54].map(color => new MeshBasicMaterial({ color, depthTest: false, transparent: true, opacity: .9 }));
  const lineMaterial = new LineBasicMaterial({ color: 0xf9eab5, depthTest: false, transparent: true, opacity: .9 });
  const nodes = [0, 1].map(() => {
    const target = new Mesh(sphere, materials[0]), anchor = new Mesh(sphere, materials[1]);
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(new Float32Array(9), 3));
    const line = new Line(geometry, lineMaterial);
    root.add(target, anchor, line);
    return { target, anchor, line };
  });
  return {
    setVisible(value) { root.visible = Boolean(value); },
    update(snapshot) {
      if (!root.visible || !snapshot) return;
      snapshot.feet.forEach((foot, index) => {
        const { target, anchor, line } = nodes[index];
        target.position.fromArray(foot.actual ?? foot.target);
        anchor.visible = line.visible = Boolean(foot.anchor);
        if (!foot.anchor) return;
        anchor.position.fromArray(foot.anchor);
        anchor.material = foot.contact ? materials[1] : materials[2];
        const positions = line.geometry.attributes.position;
        positions.setXYZ(0, ...(foot.actual ?? foot.target));
        positions.setXYZ(1, ...foot.anchor);
        positions.setXYZ(2, ...foot.anchor.map((value, axis) => value + foot.normal[axis] * .085));
        positions.needsUpdate = true;
        line.geometry.computeBoundingSphere();
      });
    },
    dispose() {
      scene.remove(root);
      sphere.dispose(); materials.forEach(material => material.dispose()); lineMaterial.dispose();
      nodes.forEach(({ line }) => line.geometry.dispose());
    },
  };
}
