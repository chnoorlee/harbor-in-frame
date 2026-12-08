import './planet.css';
import { normalAt, stops } from './planet-map.js';
import { FERRY_DOCKS, HARBOUR_SITES } from './harbour-sites.js';
import { PLANET_STORY, OPTIONAL_DISCOVERIES } from './planet-story.js';
import { createPlanetRuntime } from './planet-runtime.js';
import { createAmbientAudio } from './ambient-audio.js';
import { INTERACTION_DISTANCE } from './character-metrics.js';
import { normalizeWeather } from './weather-state.js';
import { normalizeDeviceProgress, mergeDeviceProgress, beginDevice, canAcceptDeviceCompletion } from './delivery-devices.js';
import { createDevicePanel } from './device-panel.js';
import { panelKeyAction } from './panel-input.js';

const el = (id) => document.getElementById(id);
const stage = el('stage');
const panel = el('panel');
const world = el('world');
const stick = el('joystick');
const positionAtStart = normalAt(-8.6, -17.6).toArray();
const devicePlaces = stops.slice(0, 2).map((place, index) => ({
  ...place, id: index ? 'tram-bell' : 'pier-radio', quest: place.id, person: null,
  name: index ? '阿澄的車鈴' : '碼頭對講機',
  guide: index ? '到阿澄身旁輕敲車鈴兩下，再讓餘音自然落下。' : '轉動周伯身旁的對講機旋鈕，聽聽船務台的回音。',
}));
const places = [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES, ...devicePlaces];
const optionalIds = new Set(OPTIONAL_DISCOVERIES.map(({ id }) => id));
const sites = new Map(HARBOUR_SITES.map((site) => [site.id, site]));
const docks = new Map(FERRY_DOCKS.map((dock) => [dock.id, dock]));
const interactionDistance = INTERACTION_DISTANCE;
const mapVersion = 2;
const reviewMode = import.meta.env.DEV && new URLSearchParams(location.search).has('review');
const saveKey = reviewMode ? 'little-hong-kong:review:letters:v1' : 'little-hong-kong:letters:v1';
const legacySaveKey = 'little-hong-kong:last-ferry:v1';
let reviewTools;
let state = readSave() ?? freshState();
let active = false;
let failed = false;
let pinned = null;
let nearest = null;
let nearbyDock = null;
let lastFrame;
let lastSaved = 0;
let toastTimer;
const ambient = createAmbientAudio();
let runtime;
let savePending = false;
let lastPositionSent = state.position;
let awaitingArrival = false;
let ferryRide = null;
let navTarget = null;
let currentPlaceName = '';
let devicePanel = null;
let discardDeviceDelta = false;

function freshState() {
  return { run: 'first-voyage', step: 0, deviceProgress: normalizeDeviceProgress(null, 0), found: [], visited: [], mapVersion, position: positionAtStart, started: false, sound: false, atmosphere: normalizeWeather(), outfit: { hair: 0, top: 0, bottom: 0, shoes: 0 } };
}

function readSave() {
  const state = freshState();
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (!data || typeof data !== 'object') {
      if (reviewMode) return state;
      // A new chapter starts at letter one; the previous chapter remains untouched.
      const legacy = JSON.parse(localStorage.getItem(legacySaveKey));
      state.sound = legacy?.sound === true;
      if (Array.isArray(legacy?.visited)) state.visited = [...new Set(legacy.visited.filter((id) => sites.has(id)))];
      return state;
    }
    if (typeof data.run === 'string') state.run = data.run;
    if (Number.isInteger(data.step) && data.step >= 0 && data.step <= stops.length) state.step = data.step;
    state.deviceProgress = normalizeDeviceProgress(data.deviceProgress, state.step);
    if (Array.isArray(data.found)) state.found = [...new Set(data.found.filter((id) => optionalIds.has(id)))];
    if (Array.isArray(data.visited)) state.visited = [...new Set(data.visited.filter((id) => sites.has(id)))];
    if (data.mapVersion === mapVersion && Array.isArray(data.position) && data.position.length === 3 && data.position.every(Number.isFinite)) {
      const length = Math.hypot(...data.position);
      if (length > 0.9 && length < 1.1) state.position = data.position.map((axis) => axis / length);
    } else if (state.step > 0) {
      const lastStop = stops[state.step - 1];
      state.position = normalAt(lastStop.lon, lastStop.lat).toArray();
    }
    state.started = data.started === true || state.step > 0;
    state.sound = data.sound === true;
    state.atmosphere = normalizeWeather(data.atmosphere);
    for (const part of ['hair', 'top', 'bottom', 'shoes']) {
      const count = part === 'hair' ? 3 : 4;
      if (Number.isInteger(data.outfit?.[part])) state.outfit[part] = ((data.outfit[part] % count) + count) % count;
    }
    return state;
  } catch {
    return null;
  }
}

function save({ report = false, reset = false, soundOnly = false } = {}) {
  try {
    const current = readSave() ?? state;
    if (soundOnly) {
      localStorage.setItem(saveKey, JSON.stringify({ ...current, sound: state.sound }));
      return;
    }
    if (!reset && current.run !== state.run) {
      if (report) notify('另一個分頁已重新開始。返回出發畫面可載入新的旅程。');
      return;
    }
    const previousStep = state.step;
    const previousPin = pinned;
    const moved = Math.hypot(...state.position.map((axis, index) => axis - lastPositionSent[index])) > .002;
    if (!reset) {
      state.step = Math.max(current.step, state.step);
      state.deviceProgress = mergeDeviceProgress(state.deviceProgress, current.deviceProgress, state.step);
      state.found = [...new Set([...current.found, ...state.found])];
      state.visited = [...new Set([...current.visited, ...state.visited])];
      if (state.found.includes(pinned)) pinned = null;
      state.started ||= current.started;
      state.sound = current.sound;
    }
    state.deviceProgress = normalizeDeviceProgress(state.deviceProgress, state.step);
    localStorage.setItem(saveKey, JSON.stringify({ ...state, position: moved || reset ? state.position : current.position }));
    if (moved || reset) lastPositionSent = state.position;
    savePending = false;
    if (state.step !== previousStep || pinned !== previousPin) {
      if (state.step !== previousStep && panel.open && panel.dataset.kind === 'device') panel.close();
      sync();
    }
    else updateLabels();
  } catch {
    if (!soundOnly) savePending = true;
    if (report) notify('這個瀏覽器暫時無法保存進度。');
  }
}

function notify(message) {
  el('notice').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el('notice').textContent = ''; }, 3600);
}

function tone(pitches) {
  if (!state.sound) return;
  try {
    const audio = ambient.getContext();
    if (!audio || document.hidden) return;
    if (audio.state === 'suspended') void audio.resume().catch(() => {});
    pitches.forEach((pitch, index) => {
      const voice = audio.createOscillator();
      const envelope = audio.createGain();
      const at = audio.currentTime + .02 + index * .13;
      voice.type = 'sine';
      voice.frequency.value = pitch;
      envelope.gain.setValueAtTime(.0001, at);
      envelope.gain.exponentialRampToValueAtTime(.13, at + .021);
      envelope.gain.exponentialRampToValueAtTime(.0001, at + .38);
      voice.connect(envelope).connect(audio.destination);
      voice.start(at);
      voice.stop(at + .39);
    });
  } catch {
    // Sound is optional.
  }
}

const markers = new Map(places.map((place) => {
  const marker = document.createElement('span');
  marker.className = 'marker' + (optionalIds.has(place.id) ? ' secondary' : '');
  if (sites.has(place.id)) marker.classList.add('landmark');
  marker.hidden = true;
  marker.textContent = place.person ?? place.name;
  el('markers').append(marker);
  return [place.id, marker];
}));

function button(label, action, cssClass = 'quiet') {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = cssClass;
  node.textContent = label;
  node.addEventListener('click', action);
  return node;
}

function paragraph(content, cssClass = '') {
  const node = document.createElement('p');
  node.className = cssClass;
  node.textContent = content;
  return node;
}

function target() {
  const current = stops[state.step];
  const device = devicePlaces.find(({ quest }) => quest === current?.id && ['active', 'ready'].includes(state.deviceProgress[quest]?.phase));
  return places.find(({ id }) => id === pinned) ?? device ?? current ?? null;
}

function navigationTarget(selected, position) {
  if (!selected || !position) return selected;
  const onKowloon = position[1] > 0 && position[2] > 0;
  const isKowloon = selected.region === '九龍' || selected.id === 'market';
  if (isKowloon && position[1] < 0) return docks.get('central-pier') ?? selected;
  if (!isKowloon && onKowloon && selected.lat < 0) return docks.get('tsim-sha-tsui-pier') ?? selected;
  return selected;
}

function ferryLabel(dock) {
  return '乘天星小輪去' + (dock.bank === 'island' ? '尖沙咀' : '中環');
}

function updateFerryButton() {
  const board = el('board-ferry');
  board.hidden = !active || panel.open || Boolean(ferryRide) || !nearbyDock || nearbyDock === nearest;
  if (!board.hidden) board.textContent = ferryLabel(nearbyDock);
}

function updateLabels() {
  const selected = target();
  const visiting = sites.has(selected?.id);
  el('start-label').textContent = failed ? '無法載入' : state.started ? '繼續' : '開始';
  el('sound').setAttribute('aria-pressed', String(state.sound));
  el('sound').title = state.sound ? '關閉音樂與音效' : '開啟音樂與音效';
  el('sound').setAttribute('aria-label', el('sound').title);
  el('progress').textContent = state.step + ' / ' + stops.length + ' 封';
  el('quest-kind').textContent = pinned ? visiting ? '地標導覽' : '追蹤街坊故事' : selected ? '目前任務' : '旅程完成';
  el('quest-title').textContent = selected?.name ?? '晚安，信已送到';
  el('quest-guide').textContent = ferryRide ? '乘天星小輪前往' + docks.get(ferryRide.toId).name + '。'
    : navTarget && navTarget !== selected ? '先去' + navTarget.name + '，乘渡輪到對岸。'
    : visiting ? '跟着光點走，靠近後即可互動。'
    : pinned ? '沿光點去找街坊，或在手記切回主線。'
    : selected?.guide ?? '六封信都已送到。打開郵袋重讀晚安，或繼續探索兩岸。';
  el('compass').hidden = !selected || Boolean(ferryRide);
  el('follow-route').hidden = !selected || Boolean(ferryRide);
  el('mail-progress').replaceChildren(...stops.map((stop, index) => {
    const stamp = document.createElement('span');
    stamp.className = 'mail-stamp' + (index < state.step ? ' delivered' : index === state.step ? ' current' : '');
    stamp.textContent = index < state.step ? '✓' : '✉';
    stamp.title = stop.name + (index < state.step ? ' · 已送達' : ' · 未送達');
    stamp.setAttribute('aria-label', stamp.title);
    return stamp;
  }));
}

function updateGuidedWalk(walking) {
  const control = el('follow-route');
  control.setAttribute('aria-pressed', String(walking));
  control.textContent = walking ? '停下來看看' : '沿郵路走';
}

function sync() {
  stage.dataset.view = active ? 'play' : 'intro';
  stage.dataset.panel = String(panel.open);
  el('intro').hidden = active;
  el('hud').hidden = !active;
  el('home').title = active ? '返回出發畫面' : '香港小星球';
  el('interact').hidden = !nearest || !active || panel.open || Boolean(ferryRide);
  updateFerryButton();
  stick.hidden = true;
  if (!active || panel.open) {
    updateGuidedWalk(false);
    for (const marker of markers.values()) marker.hidden = true;
  }
  runtime?.setMode(panel.open ? 'paused' : active ? 'play' : 'intro');
  navTarget = navigationTarget(target(), lastFrame?.position ?? state.position);
  runtime?.setTarget(navTarget?.id ?? null);
  runtime?.setFlags({storyRun:state.run,questStep:state.step, completed: stops.slice(0, state.step).map(({ id }) => id), deviceProgress: state.deviceProgress, beaconLit: state.step === stops.length, awaitingArrival, trail: false, atmosphere: state.atmosphere });
  updateLabels();
}

function openPanel(kicker, title, content, actions, { focusClose = false, kind = 'menu', conversationId = null } = {}) {
  if (ferryRide) return;
  if (kind !== 'device') devicePanel = null;
  panel.dataset.kind = kind;
  panel.dataset.speaker = conversationId === 'hero' ? 'hero' : 'neighbour';
  runtime?.setConversation?.(conversationId);
  el('panel-kicker').textContent = kicker;
  el('panel-title').textContent = title;
  el('panel-content').replaceChildren(...content);
  el('panel-actions').replaceChildren(...actions);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  panel.querySelector(focusClose ? 'form button' : '#panel-actions button')?.focus({ preventScroll: true });
  sync();
}

function advanceButton(node) {
  const label = node.textContent;
  node.classList.add('advance');
  node.setAttribute('aria-label', label);
  node.title = label;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 30 36');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M5 3Q3 2 3 6V30Q3 34 6 32L26 20Q29 18 26 16Z');
  svg.append(path);
  node.replaceChildren(svg);
  return node;
}

function showDialogue(id, name, title, text, actions) {
  const sentences = text.match(/[^。！？!?]+[。！？!?]?/g) ?? [text];
  const pages = [];
  let page = '';
  for (const sentence of sentences) {
    if (page && page.length + sentence.length > 76) { pages.push(page); page = ''; }
    page += sentence;
  }
  if (page) pages.push(page);
  let cursor = 0;
  function render() {
    const next = cursor < pages.length - 1
      ? [button('繼續', () => { cursor += 1; render(); }, 'primary')]
      : actions;
    next.forEach((action, index) => index ? action.classList.add('secondary-action') : advanceButton(action));
    openPanel(name, title, [paragraph(pages[cursor])], next, { kind: 'dialogue', conversationId: id });
    runtime?.setDialoguePage?.(id,cursor);
  }
  render();
}

function finishStep(place, story) {
  if (stops[state.step] !== place) return false;
  const saved = readSave();
  if (saved && (saved.run !== state.run || saved.step > state.step)) {
    adoptSavedJourney(saved);
    notify('已載入另一個分頁保存的旅程。');
    return false;
  }
  state.step = Math.max(state.step, stops.indexOf(place) + 1);
  state.deviceProgress = normalizeDeviceProgress(state.deviceProgress, state.step);
  if (lastFrame) state.position = lastFrame.position;
  pinned = null;
  nearest = null;
  save({ report: true });
  const finished = state.step === stops.length;
  awaitingArrival = finished && place.id === 'lighthouse';
  tone(finished ? [392, 523, 659, 784] : [523, 659, 784]);
  showDialogue(place.id, story.npc, finished ? '晚安，信已送到' : story.title, story.success, [
    finished ? button('看晚歸的船靠岸', watchArrival, 'primary') : button('送下一封信', () => panel.close(), 'primary'),
    button('翻開手記', showJournal),
  ]);
  return true;
}

function adoptSavedJourney(saved) {
  const changedRun = saved.run !== state.run;
  devicePanel = null;
  if (panel.open) panel.close();
  state = saved;
  pinned = nearest = null;
  if (changedRun) {
    awaitingArrival = false;
    active &&= saved.started;
    lastFrame = null;
    lastPositionSent = saved.position;
    nearbyDock = null;
    showCrossing(null);
    runtime.setPosition(saved.position);
    runtime.setOutfit(saved.outfit);
    runtime.resetView();
  }
  ambient.setEnabled(active && state.sound);
  sync();
}

function letterCard(story, place) {
  const card = document.createElement('div');
  card.className = 'letter-card';
  const address = document.createElement('span');
  address.className = 'letter-address';
  address.textContent = '致 ' + story.npc + ' · ' + place.name;
  const seal = document.createElement('span');
  seal.className = 'letter-seal';
  seal.textContent = '已送達';
  const title = document.createElement('strong');
  title.textContent = story.title;
  card.append(address, title, seal);
  return card;
}

function rereadLetter(place, story) {
  openPanel('郵袋 · 已送達的信', story.title, [letterCard(story, place), paragraph(story.success)], [
    button('放回郵袋', showJournal, 'primary'), button('繼續走', () => panel.close()),
  ]);
}

function watchArrival() {
  awaitingArrival = false;
  if (panel.open) panel.close();
  if (!active) startWalking();
  sync();
  if (active) runtime.showArrival();
}

function showEvent(place, story) {
  const device = devicePlaces.find(({ quest }) => quest === place.id);
  let accepting=false; const run=state.run;
  showDialogue(place.id, story.npc, story.title, story.greeting, [
    button(device ? '接過這封信' : story.action, async () => {
      if (!device) return startPuzzle(place, story);
      if(place.id==='pier') {
        if(accepting) {runtime.skipPerformance();return;}
        accepting=true; notify('周伯把其餘五封信交給你。再按一次可略過動作。');
        const received=await runtime.acceptLetter(); accepting=false;
        if(!received || state.run!==run || stops[state.step]!==place) return;
      }
      state.deviceProgress = beginDevice(state.deviceProgress, place.id, state.step);
      pinned = null;
      save({ report: true });
      runtime.triggerDevice(place.id, 'receive');
      nearest = null;
      panel.close();
      sync();
      notify(device.guide);
    }, 'primary'),
    button('稍後再來', () => panel.close()),
  ]);
}

function operateDevice(device) {
  const quest = device.quest;
  const place = stops[state.step];
  if (place?.id !== quest || !['active', 'ready'].includes(state.deviceProgress[quest]?.phase)) return;
  const run = state.run;
  const valid = () => state.run === run && stops[state.step]?.id === quest;
  const ui = createDevicePanel({ id: quest, progress: state.deviceProgress[quest],
    onProgress(progress) {
      if (!valid()) return;
      state.deviceProgress[quest] = progress;
      save();
      runtime.setFlags({ deviceProgress: state.deviceProgress });
    },
    onEffect(event) {
      if (!valid()) return;
      runtime.triggerDevice(quest, event);
      if (event === 'strike') tone([880]);
      else if (event === 'tune') tone([220]);
      else if (event === 'receive') tone([440, 587]);
    },
    onConfirm(progress) {
      if (!valid()) return;
      const saved = readSave() ?? state;
      if (!canAcceptDeviceCompletion(state, saved, quest, progress.phase)) {
        adoptSavedJourney(saved);
        return;
      }
      devicePanel = null;
      if (finishStep(place, PLANET_STORY[quest])) runtime.triggerDevice(quest, 'complete');
      runtime.setFlags({ deviceProgress: state.deviceProgress });
    },
    onExit: () => panel.close(),
  });
  if (!valid()) return;
  openPanel(quest === 'pier' ? '轉一轉，聽回音' : '叮、叮，晚安', device.name,
    [ui.content], ui.actions, { kind: 'device', conversationId: device.id });
  devicePanel = ui;
  discardDeviceDelta = true;
  ui.focus();
}

function startPuzzle(place, story) {
  const selection = [];
  const sequence = story.answer.length > 1;
  const feedback = paragraph('', 'feedback');
  feedback.setAttribute('role', 'status');
  const choices = document.createElement('div');
  choices.className = 'choices';
  const track = document.createElement('div');
  track.className = 'track';
  track.hidden = !sequence;
  track.setAttribute('aria-label', '已選步驟');
  const hint = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '看提示';
  hint.append(summary, paragraph(story.clue));

  function renderTrack() {
    track.replaceChildren(...story.answer.map((_, index) => {
      const item = document.createElement('span');
      item.textContent = selection[index]?.label ?? String(index + 1);
      item.className = selection[index] ? 'filled' : '';
      return item;
    }));
    for (const choice of choices.children) choice.disabled = selection.length === story.answer.length;
  }

  function submit() {
    if (selection.every(({ id }, index) => id === story.answer[index]) && selection.length === story.answer.length) {
      finishStep(place, story);
      return;
    }
    selection.length = 0;
    renderTrack();
    feedback.textContent = story.retry;
    tone([196]);
    choices.firstElementChild?.focus({ preventScroll: true });
  }

  for (const choice of story.choices) {
    const item = button(choice.label, () => {
      selection.push(choice);
      if (choice.id === 'ding' || choice.id === 'bell') tone(choice.id === 'bell' ? [880, 880] : [880]);
      renderTrack();
      if (selection.length === story.answer.length) submit();
    }, 'choice');
    item.dataset.choice = choice.id;
    choices.append(item);
  }
  renderTrack();
  openPanel(story.npc, story.title, [paragraph(story.prompt, 'prompt'), choices, track, feedback, hint], [
    ...(sequence ? [button('重新排次序', () => {
      selection.length = 0;
      feedback.textContent = '';
      renderTrack();
      choices.firstElementChild.focus({ preventScroll: true });
    })] : []),
    button('稍後再來', () => panel.close()),
  ], { kind: 'dialogue', conversationId: place.id });
  choices.firstElementChild?.focus({ preventScroll: true });
}

function discover(place) {
  if (!state.found.includes(place.id)) {
    state.found.push(place.id);
    if (lastFrame) state.position = lastFrame.position;
    if (pinned === place.id) pinned = null;
    save({ report: true });
    tone([494, 660]);
  }
  showDialogue(place.id, place.person ?? '街坊', place.title, place.greeting, [button('繼續走', () => panel.close(), 'primary')]);
}

function markVisited(siteId) {
  if (sites.has(siteId) && !state.visited.includes(siteId)) state.visited.push(siteId);
}

function visitSite(place) {
  if (pinned === place.id) pinned = null;
  markVisited(place.id);
  if (lastFrame) state.position = lastFrame.position;
  save({ report: true });
  tone([392, 587]);
  showDialogue('hero', '郵差', place.name, place.note, [button('繼續走', () => panel.close(), 'primary')]);
}

function showCrossing(ride) {
  const wasCrossing = Boolean(ferryRide);
  ferryRide = ride;
  const crossing = Boolean(ride);
  el('crossing').hidden = !crossing;
  if (ride) {
    if (!wasCrossing) el('crossing-route').textContent = '天星小輪　駛向' + docks.get(ride.toId).name;
    el('crossing-progress').value = ride.progress;
  }
  if (crossing === wasCrossing) return;
  for (const id of ['home', 'atlas', 'journal', 'help']) el(id).disabled = crossing;
  if (crossing) nearest = null;
  sync();
}

function boardFerry(dock) {
  if (!runtime.startFerry(dock.id)) return;
  const destination = FERRY_DOCKS.find(({ id }) => id !== dock.id);
  if (el('notice').textContent.startsWith('到岸了')) el('notice').textContent = '';
  if (pinned === dock.id) pinned = null;
  markVisited(dock.id);
  if (lastFrame) state.position = lastFrame.position;
  save({ report: true });
  showCrossing({ fromId: dock.id, toId: destination.id, progress: 0 });
  tone([262, 330]);
}

function onFerryArrival({ toId, position }) {
  lastFrame = null;
  state.position = position;
  if (pinned === toId) pinned = null;
  markVisited(toId);
  save({ report: true });
  showCrossing(null);
  notify('到岸了　' + docks.get(toId).name);
  world.focus({ preventScroll: true });
}

function interact(clickedId) {
  if (typeof clickedId === 'string') {
    const clickedPlace = places.find(({ id }) => id === clickedId);
    const distance = lastFrame?.waypoints.find(({ id }) => id === clickedId)?.distance;
    if (clickedPlace && distance < INTERACTION_DISTANCE) nearest = clickedPlace;
  }
  if (!active || panel.open || !nearest || ferryRide) return;
  if (nearest.quest) return operateDevice(nearest);
  if (docks.has(nearest.id)) return boardFerry(nearest);
  if (sites.has(nearest.id)) return visitSite(nearest);
  if (optionalIds.has(nearest.id)) {
    discover(nearest);
    return;
  }
  if (nearest === stops[state.step]) showEvent(nearest, PLANET_STORY[nearest.id]);
}

function trackPlace(place) {
  pinned = place.id;
  panel.close();
  if (!active) startWalking();
  sync();
}

function showAtlas() {
  const regions = [...new Set(HARBOUR_SITES.map(({ region }) => region))];
  const overview = document.createElement('div');
  overview.className = 'atlas-banks';
  overview.append(paragraph('九龍 · 尖沙咀與西九'), paragraph('↕　維多利亞港　·　天星小輪'), paragraph('香港島 · 中環、灣仔與山頂'));
  const controls = document.createElement('div');
  controls.className = 'atlas-filters';
  controls.setAttribute('aria-label', '按地區瀏覽地標');
  const listing = document.createElement('div');
  listing.className = 'atlas-list';
  const regionButtons = new Map();

  function selectRegion(region) {
    for (const [name, control] of regionButtons) control.setAttribute('aria-pressed', String(name === region));
    listing.replaceChildren(...HARBOUR_SITES.filter((place) => place.region === region).map((place) => {
      const card = document.createElement('article');
      const header = document.createElement('h3');
      header.textContent = place.name;
      const actions = document.createElement('div');
      actions.className = 'atlas-card-actions';
      if (state.visited.includes(place.id)) {
        const badge = document.createElement('small');
        badge.textContent = '已到訪';
        actions.append(badge);
      }
      const track = button(pinned === place.id ? '追蹤中' : '帶路', () => trackPlace(place));
      track.setAttribute('aria-label', '帶路去' + place.name);
      actions.append(track);
      card.append(header, paragraph(place.note), actions);
      return card;
    }));
  }

  for (const region of regions) {
    const control = button(region, () => selectRegion(region));
    controls.append(control);
    regionButtons.set(region, control);
  }
  selectRegion(sites.get(pinned)?.region ?? (state.position[1] > 0 && state.position[2] > 0 && regions.includes('九龍') ? '九龍' : regions[0]));
  openPanel('地標圖鑑 · 已到訪 ' + state.visited.length + ' / ' + HARBOUR_SITES.length, '維港兩岸', [overview, controls, listing], [
    button('繼續走', () => panel.close(), 'primary'),
    ...(pinned ? [button('返回主線', () => { pinned = null; panel.close(); sync(); })] : []),
  ], { focusClose: true });
}

function showJournal() {
  const mainList = document.createElement('ul');
  mainList.className = 'stop-list';
  function row(icon, title, accessory) {
    const item = document.createElement('li');
    const symbol = document.createElement('span');
    symbol.textContent = icon;
    const label = document.createElement('span');
    label.textContent = title;
    item.append(symbol, label, accessory);
    return item;
  }
  function small(label) {
    const note = document.createElement('small');
    note.textContent = label;
    return note;
  }
  for (const [index, stop] of stops.entries()) {
    const done = index < state.step;
    const story = PLANET_STORY[stop.id];
    mainList.append(row(done ? '✓' : '□', story.npc + ' · ' + stop.name,
      done ? button('重讀', () => rereadLetter(stop, story)) : small(index === state.step ? '待送達' : '在郵袋裏')));
  }
  const nextStop = stops[state.step];
  const direction = paragraph(nextStop
    ? '下一封：' + PLANET_STORY[nextStop.id].npc + '。' + nextStop.guide
    : '六封信都已送達。可以重讀街坊的回信，或繼續在維港兩岸走走。');
  openPanel(state.step + ' / ' + stops.length, '送信清單', [direction, mainList,
    ...(nextStop ? [paragraph(state.step < 2 ? '走近街坊後按 E 或點對話泡泡。接過信後，試試他身旁的對講機或車鈴；機旁的小牌和舊車票留着線索。' : '走近街坊後按 E 或點對話泡泡。解謎時可展開「看提示」；上一封回信也留着下一站的線索。')] : []),
  ], [
    button('繼續走', () => panel.close(), 'primary'),
    ...(state.step === stops.length ? [button('重看晚歸的船靠岸', watchArrival)] : []),
    button('操作', showHelp),
    button('時段與天氣', showWeather),
    button('回到開始', () => { panel.close(); el('home').click(); }),
  ], { focusClose: true });
}

function showWeather() {
  const settings = document.createElement('div');
  settings.className = 'weather-settings';
  for (const [key, label, options] of [
    ['time', '時段', [['story','隨郵路入夜'],['day','白晝'],['dusk','黃昏'],['night','夜晚']]],
    ['weather', '天氣', [['clear','晴朗'],['rain','細雨']]],
  ]) {
    const group = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    const controls = options.map(([value, title]) => {
      const control = button(title, () => {
        state.atmosphere = {...state.atmosphere, [key]:value};
        for (const item of controls) item.setAttribute('aria-pressed', String(item.dataset.value === value));
        sync();
        save({report:true});
      });
      control.dataset.value = value;
      control.setAttribute('aria-pressed', String(state.atmosphere[key] === value));
      return control;
    });
    group.append(legend, ...controls);
    settings.append(group);
  }
  openPanel('維港', '時段與天氣', [paragraph('隨着六封信送達，黃昏漸漸變成港灣的夜晚。也可以選一個喜歡的時段，留在這裏走走。'),settings], [
    button('回到街上', () => panel.close(), 'primary'),
    button('送信清單', showJournal),
  ], {focusClose:true});
}

function showHelp() {
  openPanel('操作', '走走，聊聊', [
    paragraph('按住畫面並拖動，郵差會朝那個方向走。也可以使用 WASD 或方向鍵。'),
    paragraph('空格跳一下。走近街坊後，點人物、對話泡泡或按 E 聊天；對話中按 E、空格或箭頭繼續。'),
    paragraph('右上角是送信清單，右下角可以開關音樂與音效、換衣服和做表情。Tab 開關清單，Esc 關閉視窗。'),
    paragraph('到了天星碼頭，點乘船按鈕就能渡過維港。'),
    paragraph('送信清單裏的「時段與天氣」可以切換白晝、黃昏、夜晚與細雨。'),
  ], [
    button('知道了', () => panel.close(), 'primary'),
    ...(state.started ? [button('重新開始', confirmReset)] : []),
  ]);
}

function showOutfits() {
  const listing = document.createElement('div');
  listing.className = 'outfit-list';
  for (const [part, label] of [['hair', '髮型'], ['top', '上衣'], ['bottom', '下裝'], ['shoes', '鞋子']]) {
    const row = document.createElement('div');
    row.className = 'outfit-row';
    const name = document.createElement('span');
    name.textContent = label;
    const value = document.createElement('output');
    value.textContent = String(state.outfit[part] + 1);
    function change(delta) {
      const count = part === 'hair' ? 3 : 4;
      state.outfit[part] = (state.outfit[part] + delta + count) % count;
      value.textContent = String(state.outfit[part] + 1);
      runtime?.setOutfit?.(state.outfit);
      save();
    }
    const previous = button('‹', () => change(-1));
    previous.setAttribute('aria-label', '上一款' + label);
    const next = button('›', () => change(1));
    next.setAttribute('aria-label', '下一款' + label);
    row.append(name, previous, value, next);
    listing.append(row);
  }
  openPanel('郵差', '換裝', [listing], [button('好了', () => panel.close(), 'primary')], { kind: 'wardrobe', conversationId: 'hero' });
}

function showEmotes() {
  const choices = document.createElement('div');
  choices.className = 'emoji-picker';
  for (const [symbol, label] of [['♥', '喜歡'], ['😀', '開心'], ['😂', '大笑'], ['😮', '驚訝'], ['😢', '傷心'], ['😠', '生氣'], ['👍', '讚'], ['👋', '你好'], ['✨', '閃亮'], ['💩', '便便']]) {
    const choice = button(symbol, () => { panel.close(); runtime?.emote?.(symbol); });
    choice.setAttribute('aria-label', label);
    choices.append(choice);
  }
  openPanel('', '表情', [choices], [], { kind: 'emotes', focusClose: true });
}

function confirmReset() {
  openPanel('重新開始', '重新送一次晚安？', [paragraph('這會清除這趟郵路的送信進度、手記與位置。')], [
    button('重新開始', () => {
      state = { ...freshState(), run: String(Date.now()) + '-' + Math.random().toString(36).slice(2), sound: state.sound, atmosphere: state.atmosphere };
      active = false;
      pinned = null;
      nearest = null;
      lastFrame = null;
      awaitingArrival = false;
      runtime.setPosition(positionAtStart);
      runtime.resetView();
      save({ report: true, reset: true });
      panel.close();
      sync();
      el('start').focus();
    }, 'primary'),
    button('保留進度', showHelp),
  ]);
}

function startWalking() {
  if (failed || active || !runtime) return;
  const saved = readSave();
  if (saved && (!savePending || saved.run !== state.run)) state = saved;
  lastPositionSent = state.position;
  const firstStart = !state.started;
  active = true;
  state.started = true;
  lastFrame = null;
  runtime.setPosition(state.position);
  runtime.resetView();
  runtime.setOutfit?.(state.outfit);
  ambient.setEnabled(state.sound);
  sync();
  save();
  world.focus({ preventScroll: true });
  if (firstStart) showDialogue('hero', '郵差', '未寄出的晚安', '碼頭的舊郵袋裏，躺着六封未送到的信。穿過唐樓、渡過維港，把街坊的晚安送回家。', [button('出發', () => panel.close(), 'primary')]);
}

function onFrame(frame) {
  if (devicePanel && panel.open && panel.dataset.kind === 'device') {
    devicePanel.tick(discardDeviceDelta ? 0 : frame.delta, !document.hidden);
    discardDeviceDelta = false;
  }
  if (!active || panel.open) return;
  lastFrame = frame;
  const control = frame.pointerControl;
  stick.hidden = !control;
  if (control) {
    stick.style.left = control.x - 44 + 'px';
    stick.style.top = control.y - 44 + 'px';
    const length = Math.max(26, Math.hypot(control.dx, control.dy));
    stick.firstElementChild.style.transform = 'translate(' + control.dx / length * 26 + 'px,' + control.dy / length * 26 + 'px)';
  }
  const bubble = el('hero-emote');
  bubble.hidden = !frame.emote || !frame.heroScreen?.visible;
  if (!bubble.hidden) {
    bubble.textContent = frame.emote.symbol;
    bubble.style.left = frame.heroScreen.x + 'px';
    bubble.style.top = frame.heroScreen.y - 24 - frame.emote.progress * 35 + 'px';
    bubble.style.transform = 'translate(-50%, -100%) scale(' + (0.85 + Math.sin(Math.min(1, frame.emote.progress * 5) * Math.PI / 2) * 0.15) + ')';
    bubble.style.opacity = String(Math.min(1, (1 - frame.emote.progress) * 4));
  }
  updateGuidedWalk(frame.guidedWalk);
  if (frame.ferry) showCrossing(frame.ferry);
  const selected = navigationTarget(target(), frame.position);
  if (selected !== navTarget) {
    navTarget = selected;
    runtime.setTarget(navTarget?.id ?? null);
    updateLabels();
  }
  const inTransit = Boolean(frame.arrival || ferryRide);
  const byId = new Map(frame.waypoints.map((point) => [point.id, point]));
  let localPlace = null;
  let localDistance = Infinity;
  for (const place of [...stops, ...HARBOUR_SITES]) {
    const distance = byId.get(place.id)?.distance ?? Infinity;
    if (distance < localDistance) { localDistance = distance; localPlace = place; }
  }
  const placeName = ferryRide ? '維多利亞港' : localPlace?.name ?? '香港小星球';
  if (placeName !== currentPlaceName) {
    currentPlaceName = placeName;
    const district = ['尖沙咀', '油麻地', '維多利亞', '鰂魚涌', '中環', '灣仔', '西九', '香港'].find(name => placeName.startsWith(name) && placeName.length > name.length);
    const split = district?.length ?? (placeName.length > 4 ? Math.ceil(placeName.length / 2) : 2);
    const lines = [placeName.slice(0, split), placeName.slice(split)].map(text => {
      const line = document.createElement('span'); line.textContent = text; return line;
    });
    el('place-name').replaceChildren(...lines);
  }
  const candidates = [stops[state.step], ...devicePlaces.filter(({ quest }) => quest === stops[state.step]?.id && ['active', 'ready'].includes(state.deviceProgress[quest]?.phase)), ...OPTIONAL_DISCOVERIES.filter(({ id }) => !state.found.includes(id)), ...docks.values()];
  if (sites.has(pinned) && !docks.has(pinned)) candidates.push(sites.get(pinned));

  let closest = Infinity;
  nearest = null;
  nearbyDock = inTransit ? null : FERRY_DOCKS.find(({ id }) => byId.get(id)?.distance < 1.45) ?? null;
  if (!inTransit) {
    for (const place of candidates) {
      if (!place) continue;
      const point = byId.get(place.id);
      const range = docks.has(place.id) ? 1.45 : sites.has(place.id) ? 1.55 : interactionDistance;
      if (!point || point.distance >= range) continue;
      const priority = place === selected ? 1 : 5 + point.distance;
      if (priority >= closest) continue;
      closest = priority;
      nearest = place;
    }
    // Untracked buildings remain discoverable when you stop right at their sign.
    if (!nearest) {
      for (const place of HARBOUR_SITES) {
        if (docks.has(place.id) || state.visited.includes(place.id)) continue;
        const distance = byId.get(place.id)?.distance;
        if (distance === undefined || distance >= Math.min(.78, closest)) continue;
        closest = distance;
        nearest = place;
      }
    }
  }
  const interaction = el('interact');
  interaction.hidden = !nearest;
  if (nearest) {
    el('interact-label').textContent = nearest.quest ? (nearest.quest === 'pier' ? '轉動對講機' : '輕敲車鈴') : docks.has(nearest.id) ? ferryLabel(nearest)
      : nearest.person ? '跟' + nearest.person + '談談' : sites.has(nearest.id) ? '看看' + nearest.name : '看一看';
    const point = byId.get(nearest.id);
    interaction.hidden = !point?.visible;
    if (point?.visible) {
      interaction.style.left = point.x + 'px';
      interaction.style.top = point.y + 'px';
    }
  }
  updateFerryButton();
  for (const point of frame.waypoints) {
    const marker = markers.get(point.id);
    if (!marker) continue;
    const isSelected = point.id === selected?.id;
    marker.hidden = inTransit || !point.visible || (!isSelected && point.id !== nearest?.id);
    if (marker.hidden) continue;
    marker.style.left = point.x + 'px';
    marker.style.top = point.y + 'px';
  }
  el('compass').hidden = inTransit || !selected;
  if (selected && !inTransit && Number.isFinite(frame.distance)) {
    el('arrow').style.transform = 'rotate(' + frame.bearing + 'rad)';
    el('distance').textContent = frame.distance < interactionDistance ? '已到附近' : '距離 ' + Math.ceil(frame.distance) + ' 步';
  }
  if (!ferryRide && performance.now() - lastSaved > 4000) {
    state.position = frame.position;
    save();
    lastSaved = performance.now();
  }
}

runtime = createPlanetRuntime({
  canvas: world,
  onFrame,
  onReviewFrame: reviewMode ? frame => reviewTools?.update(frame) : undefined,
  onInteract: interact,
  onFerryArrival,
  onError(error) {
    failed = true;
    active = false;
    if (ferryRide) showCrossing(null);
    el('start').disabled = true;
    el('error').hidden = false;
    if (panel.open) panel.close();
    sync();
    console.error(error);
  },
});
el('start').disabled = failed;
el('start').addEventListener('click', startWalking);
el('interact').addEventListener('click', interact);
el('board-ferry').addEventListener('click', () => { if (nearbyDock) boardFerry(nearbyDock); });
el('atlas').addEventListener('click', showAtlas);
el('journal').addEventListener('click', showJournal);
el('outfit').addEventListener('click', showOutfits);
el('emote').addEventListener('click', showEmotes);
el('help').addEventListener('click', showHelp);
el('recenter').addEventListener('click', () => runtime.resetView());
el('follow-route').addEventListener('click', () => {
  const walking = runtime.setGuidedWalk(el('follow-route').getAttribute('aria-pressed') !== 'true');
  updateGuidedWalk(walking);
  world.focus({ preventScroll: true });
});
el('sound').addEventListener('click', () => {
  state.sound = !state.sound;
  ambient.setEnabled(state.sound);
  tone([440, 659]);
  save({ soundOnly: true });
  updateLabels();
});
el('home').addEventListener('click', () => {
  if (!active || ferryRide) return;
  if (lastFrame) state.position = lastFrame.position;
  save({ report: true });
  active = false;
  nearest = null;
  sync();
  el('start').focus();
});
panel.addEventListener('close', () => {
  devicePanel = null;
  awaitingArrival = false;
  runtime.setConversation?.(null);
  sync();
  if (active) world.focus({ preventScroll: true });
});
window.addEventListener('keydown', event => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  const action = panelKeyAction({ code: event.code, repeat: event.repeat, active, panelOpen: panel.open,
    kind: panel.dataset.kind, ferryRide: Boolean(ferryRide),
    interactiveTarget: Boolean(event.target.closest?.('button, a, input, select, textarea, summary, [contenteditable="true"]')),
    hasAdvance: Boolean(panel.querySelector('.advance')) });
  if (action === 'journal') {
    event.preventDefault();
    showJournal();
    return;
  }
  if (action !== 'advance' || event.target.matches?.('input, select, textarea, [contenteditable="true"]')) return;
  const next = panel.querySelector('.advance');
  if (next) {
    event.preventDefault();
    event.stopImmediatePropagation();
    next.click();
  }
}, true);
document.addEventListener('visibilitychange', () => {
  discardDeviceDelta = true;
  if (document.hidden && panel.open && panel.dataset.kind === 'device') panel.close();
});
window.addEventListener('storage', event => {
  if (event.key !== saveKey) return;
  const saved = readSave();
  if (!saved) return;
  if (saved.run === state.run) {
    saved.step = Math.max(saved.step, state.step);
    saved.deviceProgress = mergeDeviceProgress(state.deviceProgress, saved.deviceProgress, saved.step);
    saved.found = [...new Set([...state.found, ...saved.found])];
    saved.visited = [...new Set([...state.visited, ...saved.visited])];
  }
  if (saved.run !== state.run || saved.step !== state.step || JSON.stringify(saved.deviceProgress) !== JSON.stringify(state.deviceProgress)) {
    adoptSavedJourney(saved);
    notify('旅程已與另一個分頁同步。');
  }
});
window.addEventListener('pagehide', event => {
  if (event.persisted) ambient.pause(); else ambient.dispose();
  if (!active || !lastFrame) return;
  state.position = lastFrame.position;
  save();
});
window.addEventListener('pageshow', event => {
  if (event.persisted && active) ambient.setEnabled(state.sound);
});
runtime.setPosition(state.position);
runtime.setOutfit?.(state.outfit);
sync();

// The baseline tools use the normal entry, renderer and controllers. Vite
// removes this development-only import from production builds.
if (reviewMode) void import('./baseline-review.js').then(({ installBaselineReview }) => {
  reviewTools = installBaselineReview({
    setReview: options => runtime.setReview(options),
    getState: () => ({ step: state.step, deviceProgress: state.deviceProgress, outfit: state.outfit, atmosphere: state.atmosphere, sound: state.sound,
      panel: panel.open ? { kind: panel.dataset.kind, title: el('panel-title').textContent } : null }),
    applyPreset(preset) {
      if (panel.open) panel.close();
      state = { ...freshState(), run: 'baseline-' + preset.id + '-' + Date.now(), started: true, step: preset.step,
        position: normalAt(...preset.location).toArray(), atmosphere: { time: 'day', weather: 'clear' } };
      state.deviceProgress = normalizeDeviceProgress(null, state.step);
      active = true;
      pinned = nearest = lastFrame = null;
      awaitingArrival = false;
      runtime.setMode('paused');
      runtime.setTarget(stops[state.step]?.id ?? null);
      runtime.setPosition(state.position);
      showCrossing(null);
      nearbyDock = null;
      runtime.setOutfit(state.outfit);
      sync();
      runtime.resetView();
      ambient.setEnabled(false);
      save({ reset: true });
      world.focus({ preventScroll: true });
    },
  });
});
