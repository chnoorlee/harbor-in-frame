import test from 'node:test';
import assert from 'node:assert/strict';
import { panelKeyAction } from '../src/panel-input.js';

const dialogue = { panelOpen: true, kind: 'dialogue', hasAdvance: true };

test('Tab opens the journal only during active walking outside panels and ferry rides', () => {
  assert.equal(panelKeyAction({ code: 'Tab', active: true }), 'journal');
  assert.equal(panelKeyAction({ code: 'Tab', active: false }), null);
  assert.equal(panelKeyAction({ code: 'Tab', active: true, ferryRide: true }), null);
  for (const kind of ['dialogue', 'journal', 'device', 'settings', undefined]) {
    assert.equal(panelKeyAction({ code: 'Tab', active: true, panelOpen: true, kind }), null,
      'an open panel must preserve native focus navigation');
  }
});

test('dialogue shortcuts advance exactly once, with E available on a focused advance button', () => {
  for (const code of ['KeyE', 'Enter', 'Space']) {
    assert.equal(panelKeyAction({ ...dialogue, code }), 'advance');
    assert.equal(panelKeyAction({ ...dialogue, code, repeat: true }), null);
  }
  assert.equal(panelKeyAction({ ...dialogue, code: 'KeyE', interactiveTarget: true }), 'advance');
  assert.equal(panelKeyAction({ code: 'Tab', active: true, repeat: true }), null);
});

test('Enter and Space retain native button actions rather than also advancing dialogue', () => {
  for (const code of ['Enter', 'Space']) {
    assert.equal(panelKeyAction({ ...dialogue, code, interactiveTarget: true }), null);
    assert.equal(panelKeyAction({ ...dialogue, code, interactiveTarget: false }), 'advance');
  }
});

test('devices, journals, inactive dialogue buttons, and the walking scene never receive advance', () => {
  for (const code of ['KeyE', 'Enter', 'Space']) {
    for (const kind of ['device', 'journal', 'settings', undefined]) {
      assert.equal(panelKeyAction({ ...dialogue, code, kind }), null);
    }
    assert.equal(panelKeyAction({ ...dialogue, code, hasAdvance: false }), null);
    assert.equal(panelKeyAction({ ...dialogue, code, panelOpen: false, active: true }), null);
  }
  for (const code of ['Escape', 'ArrowLeft', 'KeyW', 'NumpadEnter', undefined]) {
    assert.equal(panelKeyAction({ ...dialogue, code }), null);
  }
  assert.equal(panelKeyAction(), null);
});
