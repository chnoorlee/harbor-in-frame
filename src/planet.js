import './planet.css';
import { normalAt, stops } from './planet-map.js';
import { FERRY_DOCKS, HARBOUR_SITES } from './harbour-sites.js';
import { PLANET_STORY, OPTIONAL_DISCOVERIES } from './planet-story.js';
import { createPlanetRuntime } from './planet-runtime.js';

const el = (id) => document.getElementById(id);
const stage = el('stage');
const panel = el('panel');
const world = el('world');
const stick = el('joystick');
const positionAtStart = normalAt(-8.6, -17.6).toArray();
const places = [...stops, ...OPTIONAL_DISCOVERIES, ...HARBOUR_SITES];
const optionalIds = new Set(OPTIONAL_DISCOVERIES.map(({ id }) => id));
const sites = new Map(HARBOUR_SITES.map((site) => [site.id, site]));
const docks = new Map(FERRY_DOCKS.map((dock) => [dock.id, dock]));
const interactionDistance = 2.35;
const mapVersion = 2;
const saveKey = 'little-hong-kong:letters:v1';
const legacySaveKey = 'little-hong-kong:last-ferry:v1';
let state = readSave() ?? freshState();
let active = false;
let failed = false;
let pinned = null;
let nearest = null;
let nearbyDock = null;
let lastFrame;
let lastSaved = 0;
let toastTimer;
let audio;
let pointer = null;
let runtime;
let savePending = false;
let lastPositionSent = state.position;
let awaitingArrival = false;
let ferryRide = null;
let navTarget = null;

function freshState() {
  return { run: 'first-voyage', step: 0, found: [], visited: [], mapVersion, position: positionAtStart, started: false, sound: false };
}

function readSave() {
  const state = freshState();
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (!data || typeof data !== 'object') {
      // A new chapter starts at letter one; the previous chapter remains untouched.
      const legacy = JSON.parse(localStorage.getItem(legacySaveKey));
      state.sound = legacy?.sound === true;
      if (Array.isArray(legacy?.visited)) state.visited = [...new Set(legacy.visited.filter((id) => sites.has(id)))];
      return state;
    }
    if (typeof data.run === 'string') state.run = data.run;
    if (Number.isInteger(data.step) && data.step >= 0 && data.step <= stops.length) state.step = data.step;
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
      state.found = [...new Set([...current.found, ...state.found])];
      state.visited = [...new Set([...current.visited, ...state.visited])];
      if (state.found.includes(pinned)) pinned = null;
      state.started ||= current.started;
      state.sound = current.sound;
    }
    localStorage.setItem(saveKey, JSON.stringify({ ...state, position: moved || reset ? state.position : current.position }));
    if (moved || reset) lastPositionSent = state.position;
    savePending = false;
    if (state.step !== previousStep || pinned !== previousPin) sync();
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
    audio ??= new AudioContext();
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
  return places.find(({ id }) => id === pinned) ?? stops[state.step] ?? null;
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
  el('start-label').textContent = failed ? '星球未能開啟' : state.started ? '繼續這趟郵路' : '背起郵袋出發';
  el('sound').setAttribute('aria-pressed', String(state.sound));
  el('sound').title = state.sound ? '關閉音效' : '開啟音效';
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
  el('intro').hidden = active;
  el('hud').hidden = !active;
  el('home').title = active ? '返回出發畫面' : '香港小星球';
  el('interact').hidden = !nearest || !active || panel.open || Boolean(ferryRide);
  updateFerryButton();
  stick.hidden = !active || panel.open || Boolean(ferryRide);
  if (!active || panel.open) {
    updateGuidedWalk(false);
    for (const marker of markers.values()) marker.hidden = true;
  }
  runtime?.setMode(panel.open ? 'paused' : active ? 'play' : 'intro');
  navTarget = navigationTarget(target(), lastFrame?.position ?? state.position);
  runtime?.setTarget(navTarget?.id ?? null);
  runtime?.setFlags({ completed: stops.slice(0, state.step).map(({ id }) => id), beaconLit: state.step === stops.length, awaitingArrival });
  updateLabels();
}

function openPanel(kicker, title, content, actions, { focusClose = false } = {}) {
  if (ferryRide) return;
  el('panel-kicker').textContent = kicker;
  el('panel-title').textContent = title;
  el('panel-content').replaceChildren(...content);
  el('panel-actions').replaceChildren(...actions);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  panel.querySelector(focusClose ? 'form button' : '#panel-actions button')?.focus({ preventScroll: true });
  sync();
}

function finishStep(place, story) {
  state.step = Math.max(state.step, stops.indexOf(place) + 1);
  if (lastFrame) state.position = lastFrame.position;
  pinned = null;
  nearest = null;
  save({ report: true });
  const finished = state.step === stops.length;
  awaitingArrival = finished && place.id === 'lighthouse';
  tone(finished ? [392, 523, 659, 784] : [523, 659, 784]);
  openPanel(place.name + ' · ' + story.npc, finished ? '晚安，信已送到' : story.title, [
    letterCard(story, place),
    paragraph(story.success),
    paragraph(story.keepsake.icon + '  手記新增　' + story.keepsake.name, 'keepsake'),
  ], [
    finished ? button('看晚歸的船靠岸', watchArrival, 'primary') : button('送下一封信', () => panel.close(), 'primary'),
    button('翻開手記', showJournal),
  ]);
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
  openPanel(place.name + ' · ' + story.npc, story.title, [paragraph(story.greeting)], [
    button(story.action, () => startPuzzle(place, story), 'primary'),
    button('稍後再來', () => panel.close()),
  ]);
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
  openPanel(place.name + ' · ' + story.npc, story.title, [paragraph(story.greeting), paragraph(story.prompt, 'prompt'), choices, track, feedback, hint], [
    ...(sequence ? [button('重新排次序', () => {
      selection.length = 0;
      feedback.textContent = '';
      renderTrack();
      choices.firstElementChild.focus({ preventScroll: true });
    })] : []),
    button('稍後再來', () => panel.close()),
  ]);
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
  openPanel(place.person ? '街坊 · ' + place.person : '街坊留下的故事', place.title, [
    paragraph(place.greeting),
    paragraph(place.keepsake.icon + '  手記新增　' + place.keepsake.name, 'keepsake'),
  ], [button('繼續走', () => panel.close(), 'primary'), button('翻開手記', showJournal)]);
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
  openPanel(place.region, place.name, [paragraph(place.note)], [
    button('繼續走', () => panel.close(), 'primary'), button('打開地標圖鑑', showAtlas),
  ]);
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

function interact() {
  if (!active || panel.open || !nearest || ferryRide) return;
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
  const discoveryList = document.createElement('ul');
  mainList.className = discoveryList.className = 'stop-list';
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
    mainList.append(row(done ? story.keepsake.icon : '✉', stop.name,
      done ? button('重讀', () => rereadLetter(stop, story)) : small(index === state.step ? '待送達' : '在郵袋裏')));
  }
  for (const place of OPTIONAL_DISCOVERIES) {
    const found = state.found.includes(place.id);
    const accessory = found ? small(place.keepsake.name) : button(pinned === place.id ? '追蹤中' : '追蹤', () => trackPlace(place));
    discoveryList.append(row(found ? place.keepsake.icon : '◇', place.name, accessory));
  }
  openPanel('郵路手記 · 已送達 ' + state.step + ' / ' + stops.length + ' 封', '一袋未寄出的晚安', [mainList, paragraph('街角的意外收穫', 'prompt'), discoveryList], [
    button('繼續走', () => panel.close(), 'primary'),
    ...(state.step === stops.length ? [button('重看晚歸的船靠岸', watchArrival)] : []),
    ...(pinned ? [button('返回主線', () => { pinned = null; panel.close(); sync(); })] : []),
  ], { focusClose: true });
}

function showHelp() {
  openPanel('操作', '怎樣繞着星球走', [
    paragraph('鏡頭在人物身後近距離跟隨。WASD 或方向鍵按畫面方向移動，按住 Shift 可以跑步。拖曳畫面環顧街景，滾輪調整遠近。'),
    paragraph('停下腳步或沿郵路自動步行時，鏡頭會慢慢回到身後；拖曳後會先留一點時間讓你看風景。右下角 ↺ 可隨時回到人物身後。'),
    paragraph('手機用畫面左下角的搖桿移動，直接拖動畫面轉向。走近人物後，按 E、空格或畫面上的對話鍵。'),
    paragraph('沿着地面的光點，或跟隨左上角的方向箭嘴。開始下一件事前，也可以離開路線發掘街坊故事。'),
    paragraph('點選「地標」查看兩岸景點並請它帶路。跨岸時先走到天星碼頭，按 E 或點乘船按鈕。'),
    paragraph('按「沿郵路走」可以自動跟着路線步行。按移動鍵、搖桿或「停下來看看」即可停下；到了碼頭仍要親自登船。已送達的信可在手記重讀。'),
  ], [
    button('知道了', () => panel.close(), 'primary'),
    ...(state.started ? [button('重新開始', confirmReset)] : []),
  ]);
}

function confirmReset() {
  openPanel('重新開始', '重新送一次晚安？', [paragraph('這會清除這趟郵路的送信進度、手記與位置。')], [
    button('重新開始', () => {
      state = { ...freshState(), run: String(Date.now()) + '-' + Math.random().toString(36).slice(2), sound: state.sound };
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
  active = true;
  state.started = true;
  lastFrame = null;
  runtime.setPosition(state.position);
  runtime.resetView();
  sync();
  save();
  world.focus({ preventScroll: true });
}

function onFrame(frame) {
  if (!active || panel.open) return;
  lastFrame = frame;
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
  const candidates = [stops[state.step], ...OPTIONAL_DISCOVERIES.filter(({ id }) => !state.found.includes(id)), ...docks.values()];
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
    el('interact-label').textContent = docks.has(nearest.id) ? ferryLabel(nearest)
      : nearest.person ? '跟' + nearest.person + '談談' : sites.has(nearest.id) ? '看看' + nearest.name : '看一看';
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
el('help').addEventListener('click', showHelp);
el('recenter').addEventListener('click', () => runtime.resetView());
el('follow-route').addEventListener('click', () => {
  const walking = runtime.setGuidedWalk(el('follow-route').getAttribute('aria-pressed') !== 'true');
  updateGuidedWalk(walking);
  world.focus({ preventScroll: true });
});
el('sound').addEventListener('click', () => {
  state.sound = !state.sound;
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
  awaitingArrival = false;
  sync();
  if (active) world.focus({ preventScroll: true });
});

function aimJoystick(event) {
  const rect = stick.getBoundingClientRect();
  const dx = event.clientX - rect.left - rect.width / 2;
  const dy = event.clientY - rect.top - rect.height / 2;
  const scale = Math.max(27, Math.hypot(dx, dy));
  stick.firstElementChild.style.transform = 'translate(' + dx / scale * 26 + 'px,' + dy / scale * 26 + 'px)';
  runtime.setJoystick(dx / scale, dy / scale);
}
stick.addEventListener('pointerdown', (event) => {
  if (pointer !== null) return;
  pointer = event.pointerId;
  stick.setPointerCapture(pointer);
  aimJoystick(event);
});
stick.addEventListener('pointermove', (event) => { if (event.pointerId === pointer) aimJoystick(event); });
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  stick.addEventListener(type, (event) => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    stick.firstElementChild.style.transform = '';
    runtime.setJoystick(0, 0);
  });
}
window.addEventListener('pagehide', () => {
  if (!active || !lastFrame) return;
  state.position = lastFrame.position;
  save();
});
runtime.setPosition(state.position);
sync();
