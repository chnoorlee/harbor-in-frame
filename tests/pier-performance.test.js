import test from 'node:test';
import assert from 'node:assert/strict';
import { createPierPerformance } from '../src/pier-performance.js';
const advance = (s, seconds) => { for (let t = 0; t < seconds; t += .05) s.update(.05); };
const setup = () => { const s = createPierPerformance(); s.sync({run:'a',accepted:false}); return s; };
test('Zhou reads his own letter; the other five remain a unique bundle until acceptance', () => {
  const s = setup(); s.begin(); advance(s, 3);
  assert.equal(s.snapshot.owners.pier, 'npc-left');
  assert.deepEqual(Object.values(s.snapshot.owners).slice(1), Array(5).fill('bundle-tray'));
  assert.equal(s.snapshot.accepted, false);
});
test('contact transfers five IDs once, then stows them; completion does not advance any quest', async () => {
  const s = setup(); const done = s.accept(); advance(s, 2.5);
  assert.equal(s.snapshot.owners.tram, 'hero-right');
  assert.equal(s.snapshot.pending, true); advance(s, 1.5);
  assert.equal(await done, true); assert.equal(s.snapshot.owners.tram, 'bag');
  assert.equal(s.snapshot.owners.pier, 'tray'); assert.equal(await s.accept(), true);
});
test('cancel at the contact frame restores the bundle and resolves the pending action', async () => {
  const s = setup(); const done = s.accept(); advance(s, 2.6); s.cancel();
  assert.equal(await done, false); assert.equal(s.snapshot.owners.tram, 'bundle-tray');
  s.begin(); assert.equal(s.snapshot.phase, 'notice');
});
test('skip commits exactly one handoff and old-run callbacks cannot mutate a new journey', async () => {
  const s = setup(); const first = s.accept(); s.skip(); assert.equal(await first, true);
  s.sync({run:'b',accepted:false}); const second = s.accept(); s.sync({run:'c',accepted:false});
  assert.equal(await second, false); assert.equal(s.snapshot.accepted, false); assert.equal(s.snapshot.run,'c');
  assert.equal(s.skip(), false);
});
test('saved acceptance restores bag ownership; hidden time cannot advance the performance', () => {
  const s = setup(); s.begin(); s.update(100,false); assert.equal(s.snapshot.phase,'notice');
  s.sync({run:'a',accepted:true}); assert.equal(s.snapshot.owners.blue,'bag'); assert.equal(s.begin(),false);
});

test('completed deliveries stay with their recipients when the accepted journey is restored',()=>{
  const s=setup();s.sync({run:'a',accepted:true,completed:['pier','tram','blue']});
  assert.equal(s.snapshot.owners.tram,'recipient-tram');
  assert.equal(s.snapshot.owners.blue,'recipient-blue');
  assert.equal(s.snapshot.owners.market,'bag');
  s.cancel();assert.equal(s.snapshot.owners.tram,'recipient-tram');
});
