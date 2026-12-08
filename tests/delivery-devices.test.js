import test from 'node:test';
import assert from 'node:assert/strict';
import {
  beginDevice, canAcceptDeviceCompletion, canCompleteDevice, createDeviceSession, DEVICE_TIMING,
  mergeDeviceProgress, normalizeDeviceProgress, RADIO_CHANNELS, RADIO_CORRECT_CHANNEL,
} from '../src/delivery-devices.js';

const open = (id, extra = {}) => createDeviceSession({
  id, progress: beginDevice(null, id, id === 'pier' ? 0 : 1)[id], ...extra,
});

test('old saves derive completed devices from existing quest step without resetting story', () => {
  assert.deepEqual(normalizeDeviceProgress(undefined, 0), {
    pier: { phase: 'sealed', channel: 0 }, tram: { phase: 'sealed' },
  });
  assert.deepEqual(normalizeDeviceProgress(undefined, 1), {
    pier: { phase: 'complete', channel: 0 }, tram: { phase: 'sealed' },
  });
  for (const step of [2, 3, 6]) {
    const progress = normalizeDeviceProgress(null, step);
    assert.equal(progress.pier.phase, 'complete');
    assert.equal(progress.tram.phase, 'complete');
  }
});

test('invalid or future progress never unlocks a future delivery or claims completion', () => {
  const forged = { pier: { phase: 'complete', channel: Infinity }, tram: { phase: 'ready' } };
  const progress = normalizeDeviceProgress(forged, 0);
  assert.deepEqual(progress, { pier: { phase: 'active', channel: 0 }, tram: { phase: 'sealed' } });
  assert.deepEqual(beginDevice(forged, 'tram', 0), progress);
  assert.deepEqual(forged, { pier: { phase: 'complete', channel: Infinity }, tram: { phase: 'ready' } });
  for (const value of [undefined, null, [], 'ready', 4, NaN, Infinity]) {
    const clean = normalizeDeviceProgress(value, 0);
    assert.equal(clean.tram.phase, 'sealed');
    assert.equal(clean.pier.channel, 0);
  }
  for (const step of [-1, 0.5, '1', NaN, Infinity, 7, Number.MAX_SAFE_INTEGER]) {
    assert.equal(normalizeDeviceProgress(forged, step).tram.phase, 'sealed');
    assert.equal(canCompleteDevice('pier', step, 'ready'), false);
  }
  const inherited = Object.create({ pier: { phase: 'ready', channel: 2 } });
  assert.equal(normalizeDeviceProgress(inherited, 0).pier.phase, 'sealed');
  for (const entry of [{}, [], 'active', { phase: 1 }, { phase: 'unknown' }]) {
    assert.equal(normalizeDeviceProgress({ pier: entry }, 0).pier.phase, 'sealed');
  }
});

test('radio accepts five discrete channels and needs sustained correct tuning', () => {
  assert.equal(RADIO_CHANNELS.length, 5);
  assert.equal(RADIO_CORRECT_CHANNEL, 2);
  assert.equal(new Set(RADIO_CHANNELS.map(({ id }) => id)).size, 5);
  const radio = open('pier');
  for (let index = 0; index < RADIO_CHANNELS.length; index += 1) {
    radio.tune(index);
    radio.tick(index === 2 ? 0.3 : 20);
    assert.equal(radio.snapshot.canConfirm, false);
    assert.ok(radio.snapshot.feedback);
  }
  for (const channel of [-1, 5, 1.5, '2', NaN, Infinity, null]) {
    assert.equal(radio.tune(channel), false);
    assert.equal(radio.snapshot.channel, 4);
  }
  radio.tune(2);
  radio.tick(0.5);
  radio.tune(1);
  radio.tune(2);
  radio.tick(0.5);
  assert.equal(radio.snapshot.canConfirm, false, 'changing channels restarts the dwell');
  assert.equal(radio.tune(2), false);
  radio.tick(0.3);
  assert.equal(radio.snapshot.phase, 'ready');
  assert.equal(radio.snapshot.feedback, RADIO_CHANNELS[2].response);
  assert.equal(radio.progress.phase, 'ready', 'device never advances its own quest');
  assert.equal(radio.tune(0), true);
  assert.equal(radio.snapshot.canConfirm, false);
});

test('radio reload preserves channel but resets unearned dwell; earned response survives', () => {
  const radio = open('pier');
  radio.tune(2);
  radio.tick(0.6);
  const resumed = createDeviceSession({ id: 'pier', progress: radio.progress });
  assert.deepEqual(resumed.progress, { phase: 'active', channel: 2 });
  resumed.tick(0.3);
  assert.equal(resumed.snapshot.canConfirm, false);
  resumed.tick(0.5);
  const ready = createDeviceSession({ id: 'pier', progress: resumed.progress });
  assert.equal(ready.snapshot.canConfirm, true);
  assert.equal(ready.snapshot.tuningProgress, 1);
  for (const channel of [0, 1, 3, 4, NaN, -1, 1.5, '2']) {
    assert.equal(normalizeDeviceProgress({ pier: { phase: 'ready', channel } }, 0).pier.phase, 'active');
  }
});

test('bell uses two actual strikes then a natural one-second rest', () => {
  const bell = open('tram');
  bell.tick(100);
  assert.equal(bell.snapshot.hits, 0);
  assert.equal(bell.strike(), true);
  bell.tick(3);
  bell.strike();
  assert.equal(bell.snapshot.hits, 2);
  assert.equal(bell.snapshot.waiting, true);
  assert.equal(bell.snapshot.canConfirm, false);
  bell.tick(0.99);
  assert.equal(bell.snapshot.canConfirm, false);
  bell.tick(0.01);
  assert.equal(bell.snapshot.canConfirm, true);
  assert.equal(bell.snapshot.waiting, false);
  assert.equal(bell.strike(), false, 'a ready device cannot accidentally erase its earned result');
  assert.equal(bell.retry(), false);
});

test('late or extra bell strikes retry without allowing an accidental completion', () => {
  const bell = open('tram');
  bell.strike();
  bell.tick(3.01);
  assert.equal(bell.snapshot.status, 'retry');
  assert.equal(bell.snapshot.hits, 0);
  bell.strike();
  bell.strike();
  bell.tick(0.7);
  bell.strike();
  assert.equal(bell.snapshot.status, 'retry');
  assert.equal(bell.snapshot.hits, 0);
  bell.tick(3);
  assert.equal(bell.snapshot.canConfirm, false);
  bell.strike();
  bell.tick(0.6);
  bell.strike();
  bell.tick(1);
  assert.equal(bell.snapshot.canConfirm, true);
});

test('assisted bell removes the strike deadline but still waits for natural decay', () => {
  const bell = open('tram', { assisted: true });
  bell.strike();
  bell.tick(120);
  assert.equal(bell.snapshot.hits, 1);
  bell.strike();
  assert.equal(bell.snapshot.canConfirm, false);
  bell.tick(0.9);
  assert.equal(bell.snapshot.canConfirm, false);
  bell.tick(0.1);
  assert.equal(bell.snapshot.canConfirm, true);
  const toggled = open('tram', { assisted: true });
  toggled.strike();
  toggled.tick(9);
  toggled.setAssisted(false);
  assert.equal(toggled.snapshot.status, 'retry');
  assert.equal(toggled.snapshot.hits, 0);
});

test('exiting or refreshing unfinished bell resets transient strikes, earned readiness persists', () => {
  const bell = open('tram');
  bell.strike();
  bell.strike();
  bell.tick(0.9);
  assert.deepEqual(bell.progress, { phase: 'active' }, 'no timings or strikes are persisted');
  const resumed = createDeviceSession({ id: 'tram', progress: bell.progress });
  resumed.tick(50);
  assert.equal(resumed.snapshot.hits, 0);
  assert.equal(resumed.snapshot.canConfirm, false);
  resumed.strike();
  resumed.strike();
  resumed.tick(1);
  const ready = createDeviceSession({ id: 'tram', progress: resumed.progress });
  assert.equal(ready.snapshot.canConfirm, true);
  assert.deepEqual(normalizeDeviceProgress({ tram: ready.progress }, 1).tram, { phase: 'ready' });
});

test('hidden ticks and invalid elapsed values cannot tune, expire, or finish a device', () => {
  const radio = open('pier');
  const bell = open('tram');
  radio.tune(2);
  bell.strike();
  for (const device of [radio, bell]) {
    const before = device.snapshot;
    device.tick(500, { active: false });
    for (const value of [-1, NaN, Infinity, -Infinity, '1', undefined, null]) device.tick(value);
    assert.deepEqual(device.snapshot, before);
  }
  bell.strike();
  bell.tick(100, { active: false });
  assert.equal(bell.snapshot.waitProgress, 0);
  bell.tick(1);
  assert.equal(bell.snapshot.canConfirm, true);
});

test('frame partitions yield the same completed state and sealed devices cannot operate', () => {
  for (const slices of [1, 10, 60, 144]) {
    const radio = open('pier');
    radio.tune(2);
    const bell = open('tram');
    bell.strike();
    bell.strike();
    for (let frame = 0; frame < slices; frame += 1) {
      radio.tick(DEVICE_TIMING.tune / slices);
      bell.tick(DEVICE_TIMING.bellRest / slices);
    }
    assert.equal(radio.snapshot.canConfirm, true);
    assert.equal(bell.snapshot.canConfirm, true);
  }
  for (const id of ['pier', 'tram']) {
    const sealed = createDeviceSession({ id });
    assert.equal(sealed.tune(2), false);
    assert.equal(sealed.strike(), false);
    assert.equal(sealed.tick(100), false);
    assert.equal(sealed.snapshot.canConfirm, false);
  }
});

test('completion guard matches exactly the current quest and earned phase', () => {
  assert.equal(canCompleteDevice('pier', 0, 'ready'), true);
  assert.equal(canCompleteDevice('tram', 1, 'ready'), true);
  for (const id of ['pier', 'tram', 'unknown', '__proto__']) {
    for (const step of [0, 1, 2, 6]) {
      for (const phase of ['sealed', 'active', 'complete']) assert.equal(canCompleteDevice(id, step, phase), false);
    }
  }
  assert.equal(canCompleteDevice('pier', 1, 'ready'), false);
  assert.equal(canCompleteDevice('tram', 0, 'ready'), false);
  assert.equal(canCompleteDevice('tram', 2, 'ready'), false);
  assert.throws(() => createDeviceSession({ id: '__proto__' }), TypeError);
  const session = open('pier');
  const persisted = session.progress;
  persisted.phase = 'complete';
  persisted.channel = 2;
  assert.deepEqual(session.progress, { phase: 'active', channel: 0 }, 'returned state objects cannot mutate an existing session');
  const complete = createDeviceSession({ id: 'pier', progress: { phase: 'complete', channel: 2 } });
  assert.equal(complete.tune(1), false);
  assert.equal(complete.tick(10), false);
  assert.equal(complete.snapshot.canConfirm, false);
});

test('same-run merge preserves earned readiness and derives completion only from quest step', () => {
  const local = { pier: { phase: 'active', channel: 4 }, tram: { phase: 'sealed' } };
  const remote = { pier: { phase: 'ready', channel: 2 }, tram: { phase: 'ready' } };
  const merged = mergeDeviceProgress(local, remote, 0);
  assert.deepEqual(merged, { pier: { phase: 'ready', channel: 2 }, tram: { phase: 'sealed' } });
  assert.deepEqual(mergeDeviceProgress(remote, local, 0), merged, 'ready survives a stale active save');
  assert.deepEqual(mergeDeviceProgress(local, remote, 1), {
    pier: { phase: 'complete', channel: 4 }, tram: { phase: 'ready' },
  });
  assert.deepEqual(mergeDeviceProgress(local, remote, 2), {
    pier: { phase: 'complete', channel: 4 }, tram: { phase: 'complete' },
  });
  assert.equal(local.pier.channel, 4);
  assert.equal(remote.tram.phase, 'ready');
});

test('active beats sealed and equally active merges preserve this tab’s tuned channel', () => {
  const local = { pier: { phase: 'active', channel: 3 } };
  const remote = { pier: { phase: 'active', channel: 1 } };
  assert.equal(mergeDeviceProgress(local, remote, 0).pier.channel, 3);
  assert.deepEqual(mergeDeviceProgress(null, remote, 0).pier, { phase: 'active', channel: 1 });
  assert.deepEqual(mergeDeviceProgress(local, null, 0).pier, { phase: 'active', channel: 3 });
  assert.deepEqual(mergeDeviceProgress({ tram: { phase: 'sealed' } }, { tram: { phase: 'active' } }, 1).tram,
    { phase: 'active' });
  assert.equal(mergeDeviceProgress(null, { pier: { phase: 'ready', channel: 99 } }, 0).pier.phase, 'active');
});

test('cross-tab completion guard rejects foreign runs, stale tasks, and invalid saves', () => {
  const current = { run: 'trip-b', step: 1 };
  assert.equal(canAcceptDeviceCompletion(current, { ...current }, 'tram', 'ready'), true);
  assert.equal(canAcceptDeviceCompletion(current, { run: 'trip-b', step: 0 }, 'tram', 'ready'), true);
  for (const saved of [null, undefined, {}, { run: 'trip-a', step: 1 }, { run: 'trip-b', step: 2 },
    { run: 'trip-b', step: -1 }, { run: 'trip-b', step: '1' }, { run: 'trip-b', step: NaN }]) {
    assert.equal(canAcceptDeviceCompletion(current, saved, 'tram', 'ready'), false);
  }
  assert.equal(canAcceptDeviceCompletion(current, current, 'pier', 'ready'), false);
  assert.equal(canAcceptDeviceCompletion(current, current, 'tram', 'active'), false);
  assert.equal(canAcceptDeviceCompletion(null, current, 'tram', 'ready'), false);
  assert.equal(canAcceptDeviceCompletion({}, {}, 'pier', 'ready'), false);
});
