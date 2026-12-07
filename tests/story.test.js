import test from 'node:test';
import assert from 'node:assert/strict';
import { stops } from '../src/planet-map.js';
import { PLANET_STORY, OPTIONAL_DISCOVERIES } from '../src/planet-story.js';
import { HARBOUR_SITES } from '../src/harbour-sites.js';

test('all six deliveries form one complete story with a final ending', () => {
  assert.equal(stops.length, 6);
  assert.deepEqual(Object.keys(PLANET_STORY).sort(), stops.map(({ id }) => id).sort());
  for (const [index, stop] of stops.entries()) {
    const story = PLANET_STORY[stop.id];
    assert.equal(story.next, stops[index + 1]?.id ?? null, `${stop.id}: broken delivery chain`);
    assert.equal(story.npc, stop.person, `${stop.id}: the marked character and dialogue must agree`);
    for (const field of ['title', 'npc', 'greeting', 'action', 'prompt', 'clue', 'retry', 'success']) {
      assert.equal(typeof story[field], 'string', `${stop.id}.${field}`);
      assert.ok(story[field].trim(), `${stop.id}.${field} cannot be empty`);
    }
    assert.ok(story.keepsake.name && story.keepsake.icon, `${stop.id}: missing delivered memento`);
  }
});

test('every puzzle can be completed using its actual visible choices', () => {
  for (const [id, story] of Object.entries(PLANET_STORY)) {
    const choices = new Set(story.choices.map((choice) => choice.id));
    assert.equal(choices.size, story.choices.length, `${id}: duplicate choice IDs`);
    assert.ok(story.choices.length >= 2, `${id}: no meaningful choice`);
    assert.ok(story.answer.length > 0, `${id}: no solution`);
    for (const choice of story.choices) assert.ok(choice.label.trim(), `${id}: blank choice`);
    for (const step of story.answer) assert.ok(choices.has(step), `${id}: unreachable answer ${step}`);
  }
});

test('places and side stories have unique stable IDs and finite coordinates', () => {
  const places = [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES];
  assert.equal(new Set(places.map(({ id }) => id)).size, places.length);
  for (const place of places) {
    assert.ok(Number.isFinite(place.lon) && Number.isFinite(place.lat), place.id);
    assert.ok(place.lat >= -90 && place.lat <= 90, place.id);
    assert.ok(place.name.trim(), place.id);
  }
  assert.equal(OPTIONAL_DISCOVERIES.length, 3);
  for (const place of OPTIONAL_DISCOVERIES) {
    assert.ok(place.title && place.greeting && place.keepsake.name && place.keepsake.icon, place.id);
  }
});
