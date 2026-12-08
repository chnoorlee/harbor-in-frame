import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Scene, Vector3 } from 'three';
import { createStoryDevices } from '../src/scene-devices.js';

function fixture() {
  const scene = new Scene();
  const anchors = {
    pier: { normal: new Vector3(.3, .8, -.4).normalize(), forward: new Vector3(0, 0, 1) },
    tram: { normal: new Vector3(0, 1, 0), forward: new Vector3(0, 1, 0) },
  };
  const devices = createStoryDevices(scene, { groundRadius: () => 18, anchors });
  return { devices, anchors, scene, radio: devices.items[0].root, bell: devices.items[1].root };
}

test('story props follow the spherical surface, including a pole, without modifying anchors', () => {
  const { devices, anchors } = fixture();
  assert.equal(anchors.pier.forward.z, 1);
  for (const item of devices.items) {
    assert.ok(Math.abs(item.root.position.length() - 18) < 1e-8);
    const up = new Vector3(0, 1, 0).applyQuaternion(item.root.quaternion);
    const forward = new Vector3(0, 0, 1).applyQuaternion(item.root.quaternion);
    assert.ok(up.distanceTo(anchors[item.quest].normal) < 1e-8);
    assert.ok(Math.abs(forward.dot(up)) < 1e-8);
    assert.ok(item.focus.length() > 18.3 && item.focus.length() < 18.6);
    assert.equal(item.root.userData.deviceId, item.id);
    item.root.traverse(object => assert.equal(object.userData.cameraObstacle, false));
    item.root.position.set(0, 0, 0);
    item.root.quaternion.identity();
    const size = new Box3().setFromObject(item.root).getSize(new Vector3());
    assert.ok(size.y > .4 && size.y < .66, 'usable height should remain below the courier');
    assert.ok(size.x < .7, 'props must fit beside the existing pavement');
  }
});

test('radio tuning moves a physical dial and needle, and completion remains visible', () => {
  const { devices, radio } = fixture();
  const dial = radio.getObjectByName('radio-dial');
  const needle = radio.getObjectByName('radio-needle');
  const initialAngle = dial.rotation.z;
  const initialNeedle = needle.position.x;
  devices.setState({ pier: { phase: 'active', channel: 4 } });
  devices.trigger('pier', 'tune');
  devices.update(.05);
  assert.notEqual(dial.rotation.z, initialAngle);
  assert.ok(dial.rotation.z > -initialAngle, 'dial should interpolate rather than jump');
  assert.ok(needle.position.x > initialNeedle);
  for (let i = 0; i < 100; i++) devices.update(.02);
  assert.ok(Math.abs(dial.rotation.z + initialAngle) < 1e-6);
  devices.setState({ pier: { phase: 'complete' } });
  devices.trigger('pier', 'complete');
  for (let i = 0; i < 100; i++) devices.update(.02);
  assert.equal(radio.getObjectByName('radio-reservation').visible, true);
  assert.equal(radio.userData.storyState.channel, 4);
  assert.equal(needle.rotation.z, 0);
});

test('hand contact anchors stay on the actual dial and animated bell handle', () => {
  const {devices,scene,radio,bell}=fixture();
  const [radioItem,bellItem]=devices.items;
  assert.equal(radioItem.contact.parent,radio.getObjectByName('radio-dial'));
  assert.equal(bellItem.contact.parent,bell.getObjectByName('bell-pull-handle'));
  scene.updateMatrixWorld(true);
  const original=bellItem.contact.getWorldPosition(new Vector3());
  devices.trigger('tram','strike'); devices.update(.06);
  scene.updateMatrixWorld(true);
  const moved=bellItem.contact.getWorldPosition(new Vector3());
  assert.ok(original.distanceTo(moved)>.001,'the target follows the moving striker hierarchy');
  assert.ok(original.distanceTo(moved)<.08,'the short handle remains a local hand interaction');
  assert.ok(radioItem.contact.getWorldPosition(new Vector3()).distanceTo(radioItem.focus)<.12);
});

test('bell strikes animate and decay; reduced motion is stable and gives visible feedback', () => {
  const { devices, bell } = fixture();
  const pivot = bell.getObjectByName('bell-pivot');
  const striker = bell.getObjectByName('bell-striker');
  const pulse = bell.getObjectByName('bell-pulse');
  devices.trigger('tram', 'strike');
  devices.update(.06);
  assert.notEqual(pivot.rotation.z, 0);
  assert.notEqual(striker.rotation.z, 0);
  assert.equal(pulse.visible, true);
  for (let i = 0; i < 100; i++) devices.update(.02);
  assert.equal(pivot.rotation.z, 0);
  assert.equal(striker.rotation.z, 0);
  assert.equal(pulse.visible, false);
  devices.trigger('tram', 'strike');
  devices.update(.06, { motion: false });
  assert.equal(pivot.rotation.z, 0);
  assert.equal(striker.rotation.z, 0);
  assert.equal(pulse.visible, true);
  assert.equal(pulse.scale.x, 1);
});

test('state restoration shows physical clues and preserves the other quest on partial updates', () => {
  const { devices, radio, bell } = fixture();
  devices.setState({ pier: { phase: 'ready', channel: 2 }, tram: { phase: 'complete' } });
  devices.update(0, { motion: false });
  assert.equal(radio.getObjectByName('radio-dial').rotation.z, 0);
  assert.equal(bell.getObjectByName('bell-envelope').visible, true);
  devices.setState({ pier: { phase: 'complete', channel: NaN } });
  devices.update(NaN);
  assert.equal(bell.getObjectByName('bell-envelope').visible, true);
  assert.equal(radio.getObjectByName('radio-reservation').visible, true);
  assert.equal(radio.userData.storyState.channel, 2);
  assert.ok(radio.getObjectByName('radio-channel-clue'));
  assert.ok(bell.getObjectByName('bell-ticket-clue'));
  assert.ok(Number.isFinite(radio.getObjectByName('radio-dial').rotation.z));
});
