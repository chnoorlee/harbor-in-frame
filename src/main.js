import './style.css';
import { createRuntime } from './runtime.js';
import { canWalk, groundHeight } from './world.js';
import { exportPostcard, stamp, stops } from './postcards.js';

const storageKey = 'harbor-in-frame:v1';
const spawn = { x: 5, z: 15 };
const byId = (id) => document.getElementById(id);
const control = (text, action, primary = false) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = primary ? 'primary' : 'secondary';
  button.textContent = text;
  button.addEventListener('click', action);
  return button;
};
const text = (content) => {
  const p = document.createElement('p');
  p.className = 'detail';
  p.textContent = content;
  return p;
};
const dialog = byId('panel');
const start = byId('start');
const sound = byId('sound');
const route = byId('route-stops');
const stick = byId('joystick');
const interactButton = byId('interact');
const radar = byId('radar').getContext('2d');
const cards = new Map();
const markers = new Map();
let game = freshSave();
let active = false;
let failed = false;
let targetId = null;
let nearest = null;
let lastFrame = null;
let noticeTimeout;
let lastRadar = 0;
let lastSave = 0;
let savedLocally = true;
let audio;

function freshSave() {
  return { run: 'first-walk', position: { ...spawn }, photos: {}, complete: false, started: false, sound: false };
}

function readSave() {
  const state = freshSave();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== 'object') return state;
    state.run = typeof saved.run === 'string' ? saved.run : state.run;
    for (const { id } of stops) {
      const photo = saved.photos?.[id];
      if (typeof photo === 'string' && photo.startsWith('data:image/jpeg;base64,') && photo.length < 500000) state.photos[id] = photo;
    }
    const { x, z } = saved.position ?? {};
    if (Number.isFinite(x) && Number.isFinite(z) && canWalk(x, z)) state.position = { x, z };
    state.complete = saved.complete === true && Object.keys(state.photos).length === stops.length;
    state.started = saved.started === true;
    state.sound = saved.sound === true;
  } catch {
    return null;
  }
  return state;
}

function storeSave({ showError = false, newWalk = false, soundOnly = false } = {}) {
  try {
    const current = readSave() ?? game;
    if (soundOnly) {
      localStorage.setItem(storageKey, JSON.stringify({ ...current, sound: game.sound }));
      return;
    }
    if (!newWalk && current.run !== game.run) {
      if (showError) notify('另一個分頁已重新開始，這個分頁的進度暫時只保留在畫面上。');
      return;
    }
    if (!newWalk) {
      const before = count();
      const wasComplete = game.complete;
      game.photos = { ...current.photos, ...game.photos };
      game.complete = current.complete || game.complete;
      game.started = current.started || game.started;
      if (game.sound !== current.sound) {
        game.sound = current.sound;
        updateSound();
      }
      if (count() !== before || game.complete !== wasComplete) refreshLabels();
    }
    localStorage.setItem(storageKey, JSON.stringify(game));
    savedLocally = true;
  } catch {
    if (!soundOnly) savedLocally = false;
    if (showError) notify('瀏覽器無法保存進度，明信片仍可在這次遊戲中下載。');
  }
}

function notify(message) {
  const notice = byId('notice');
  notice.textContent = message;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => { notice.textContent = ''; }, 3300);
}

function updateSound() {
  sound.setAttribute('aria-label', game.sound ? '關閉聲音' : '開啟聲音');
  sound.setAttribute('aria-pressed', String(game.sound));
  sound.querySelector('.button-label').textContent = game.sound ? '聲音開' : '聲音關';
}

function audioContext() {
  if (!game.sound) return null;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume().catch(() => {});
    return audio;
  } catch {
    return null;
  }
}

function playChime(notes) {
  const context = audioContext();
  if (!context) return;
  notes.forEach((frequency, index) => {
    const time = context.currentTime + index * .11;
    const voice = context.createOscillator();
    const envelope = context.createGain();
    voice.type = 'sine';
    voice.frequency.value = frequency;
    envelope.gain.setValueAtTime(.001, time);
    envelope.gain.exponentialRampToValueAtTime(.12, time + .015);
    envelope.gain.exponentialRampToValueAtTime(.001, time + .27);
    voice.connect(envelope).connect(context.destination);
    voice.start(time);
    voice.stop(time + .28);
  });
}

const count = () => Object.keys(game.photos).length;
const allTaken = () => count() === stops.length;
const target = () => stops.find((stop) => stop.id === targetId && !game.photos[stop.id])
  ?? stops.find((stop) => !game.photos[stop.id]) ?? (game.complete ? null : stops[0]);

function refreshLabels() {
  const selected = target();
  const total = `${count()} / ${stops.length}`;
  for (const stop of stops) {
    const { button, checked } = cards.get(stop.id);
    checked.hidden = !game.photos[stop.id];
    button.setAttribute('aria-pressed', String(active && selected === stop));
    button.setAttribute('aria-label', `${stop.name}，${game.photos[stop.id] ? '已取景' : '待取景'}`);
  }
  byId('goal-title').textContent = game.complete ? '自由漫遊' : allTaken() ? '返回中環碼頭' : selected.name;
  byId('goal-count').textContent = total;
  byId('album-count').textContent = total;
  start.querySelector('span').textContent = failed ? '3D 場景無法開啟' : game.started ? '繼續散步' : '開始散步';
}

function syncMode() {
  document.body.dataset.view = active ? 'play' : 'intro';
  byId('intro').hidden = active;
  byId('hud').hidden = !active;
  stick.hidden = !active || dialog.open;
  interactButton.hidden = !active || dialog.open || !nearest;
  if (!active || dialog.open) markers.forEach((marker) => { marker.hidden = true; });
  runtime.setMode(dialog.open ? 'paused' : active ? 'play' : 'intro');
  refreshLabels();
}

function openPanel(kicker, title, content, actions) {
  byId('panel-kicker').textContent = kicker;
  byId('panel-title').textContent = title;
  byId('panel-content').replaceChildren(...content);
  byId('panel-actions').replaceChildren(...actions);
  if (!dialog.open) dialog.showModal();
  syncMode();
}

function begin() {
  if (failed || active) return;
  const saved = readSave();
  if (saved && (savedLocally || saved.run !== game.run)) {
    game = saved;
    updateSound();
  }
  active = true;
  game.started = true;
  audioContext();
  runtime.setPlayer(game.position.x, game.position.z);
  runtime.resetView();
  if (dialog.open) dialog.close();
  syncMode();
  byId('world').focus({ preventScroll: true });
  storeSave({ showError: true });
  if (!game.complete && !count()) notify('沿着橙色標記，靠近取景點。');
}

function chooseStop(stop) {
  if (game.photos[stop.id]) {
    showPhoto(stop);
  } else if (!active) {
    const go = control('開始散步', () => {
      targetId = stop.id;
      begin();
    }, true);
    go.disabled = failed;
    openPanel(stop.english.toUpperCase(), stop.name, [text(stop.story)], [go]);
  } else {
    targetId = stop.id;
    refreshLabels();
    notify(`已標記 ${stop.name}`);
  }
}

function photoImage(stop) {
  const image = new Image();
  image.className = 'photo';
  image.src = game.photos[stop.id];
  image.alt = `遊戲內拍攝的${stop.name}`;
  return image;
}

function showPhoto(stop, justTaken = false) {
  openPanel(stop.english.toUpperCase(), stop.name, [photoImage(stop), text(stop.story)], [
    control(justTaken && allTaken() ? '回碼頭製作明信片' : active ? '繼續散步' : '關閉', () => dialog.close(), true),
    control('打開相簿', showAlbum)
  ]);
}

function showAlbum() {
  const grid = document.createElement('div');
  grid.className = 'photo-grid';
  stops.forEach((stop) => {
    const card = document.createElement('figure');
    card.className = 'album-photo';
    const image = game.photos[stop.id] ? photoImage(stop) : document.createElement('div');
    if (!game.photos[stop.id]) {
      image.className = 'unshot';
      image.textContent = '還未取景';
    }
    const caption = document.createElement('figcaption');
    caption.textContent = stop.name;
    card.append(image, caption);
    grid.append(card);
  });
  const actions = [];
  if (game.complete) actions.push(control('下載明信片', download, true));
  actions.push(control('關閉', () => dialog.close()));
  openPanel('PHOTO ALBUM', `相簿 · ${count()} / ${stops.length}`, [grid], actions);
}

async function download() {
  try {
    await exportPostcard(game.photos);
  } catch {
    byId('panel-content').append(text('明信片未能匯出，請關閉相簿再重試。'));
  }
}

function finish() {
  game.complete = true;
  storeSave({ showError: true });
  playChime([392, 523, 659, 784]);
  openPanel('POSTCARD FROM HONG KONG', '把海風寄出去', [
    text('四張相片集齊了。把這張港島明信片留給自己，或者寄給一個想一起散步的人。')
  ], [control('下載明信片', download, true), control('留在島上散步', () => dialog.close())]);
}

function triggerInteract() {
  if (!active || dialog.open || !nearest) return;
  if (game.photos[nearest.id]) {
    if (nearest === stops[0] && allTaken() && !game.complete) finish();
    return;
  }
  const stop = nearest;
  const { x, z, width, lift } = stop.frame;
  const photo = runtime.capture({ x, z, width, y: groundHeight(x, z) + lift });
  if (!photo) {
    notify('相機暫時無法取景，請再試一次。');
    return;
  }
  game.photos[stop.id] = photo;
  storeSave({ showError: true });
  playChime([523, 784]);
  const flash = byId('flash');
  flash.classList.remove('firing');
  void flash.offsetWidth;
  flash.classList.add('firing');
  showPhoto(stop, true);
}

function showInstructions() {
  const list = document.createElement('dl');
  list.className = 'help-list';
  const entries = [
    ['移動', 'WASD、方向鍵，或左下角的觸屏搖桿。'],
    ['快走', '移動時按住 Shift。'],
    ['視角', '拖曳畫面旋轉，滑鼠滾輪調整遠近。右上角 ↺ 可復位。'],
    ['取景', '走近地標，按 E、空白鍵或畫面上的取景按鈕。'],
    ['路線', '點選下方地標進行標記。拍齊四張後回中環碼頭。']
  ];
  for (const [term, detail] of entries) {
    const label = document.createElement('dt');
    label.textContent = term;
    const description = document.createElement('dd');
    description.textContent = detail;
    list.append(label, description);
  }
  const actions = [control('知道了', () => dialog.close(), true)];
  if (game.started) actions.push(control('重新開始', confirmReset));
  openPanel('CONTROLS', '怎樣散步', [list], actions);
}

function confirmReset() {
  openPanel('NEW WALK', '重新開始散步？', [text('這會清除這一趟的相片和位置。已下載的明信片仍可保留。')], [
    control('重新開始', () => {
      game = { ...freshSave(), run: String(Date.now()) + '-' + Math.random().toString(36).slice(2), sound: game.sound };
      active = false;
      targetId = null;
      nearest = null;
      storeSave({ showError: true, newWalk: true });
      runtime.setPlayer(spawn.x, spawn.z);
      runtime.resetView();
      dialog.close();
      syncMode();
      start.focus();
    }, true),
    control('保留進度', showInstructions)
  ]);
}

function renderRadar(frame, selected) {
  const { width, height } = radar.canvas;
  radar.clearRect(0, 0, width, height);
  radar.fillStyle = '#d8ecdf';
  radar.fillRect(0, 0, width, height);
  const project = (x, z) => [width / 2 + x * 2.78, height / 2 + z * 2.47];
  radar.beginPath();
  for (const [x, z] of [[-41, 6], [-39, -8], [-28, -20], [-14, -26], [6, -24], [26, -21], [39, -10], [42, 2], [34, 13], [24, 21], [10, 25], [-13, 24], [-32, 19]]) {
    radar.lineTo(...project(x, z));
  }
  radar.closePath();
  radar.fillStyle = '#90b397';
  radar.fill();
  radar.strokeStyle = '#5f8c77';
  radar.lineWidth = 2;
  radar.stroke();
  for (const stop of stops) {
    radar.beginPath();
    radar.arc(...project(stop.x, stop.z), stop === selected ? 7 : 4.5, 0, Math.PI * 2);
    radar.fillStyle = stop === selected ? '#ffb260' : game.photos[stop.id] ? '#235b4e' : '#faf4dd';
    radar.fill();
  }
  radar.save();
  radar.translate(...project(frame.x, frame.z));
  radar.rotate(-frame.heading);
  radar.beginPath();
  radar.moveTo(0, 10);
  radar.lineTo(-7, -6);
  radar.lineTo(7, -6);
  radar.closePath();
  radar.fillStyle = '#28554f';
  radar.fill();
  radar.strokeStyle = '#f9f5df';
  radar.stroke();
  radar.restore();
  radar.fillStyle = '#3b6555';
  radar.font = 'bold 18px monospace';
  radar.fillText('N', 253, 24);
}

function onFrame(frame) {
  lastFrame = frame;
  if (!active || dialog.open) return;
  game.position = { x: frame.x, z: frame.z };
  const selected = target();
  const candidates = stops.filter((stop) => !game.photos[stop.id] || (stop === stops[0] && allTaken() && !game.complete));
  let distance = 5.4;
  let closest = null;
  for (const stop of candidates) {
    const length = Math.hypot(frame.x - stop.x, frame.z - stop.z);
    const marker = markers.get(stop.id);
    const point = frame.project({ x: stop.x, y: groundHeight(stop.x, stop.z) + 3.1, z: stop.z });
    marker.hidden = !point.visible || (stop !== selected && length > 13);
    marker.classList.toggle('target', stop === selected);
    if (!marker.hidden) marker.style.transform = `translate(${Math.round(point.x)}px, ${Math.round(point.y)}px) translate(-50%, -100%)`;
    if (length <= distance) {
      distance = length;
      closest = stop;
    }
  }
  for (const stop of stops) {
    if (!candidates.includes(stop)) markers.get(stop.id).hidden = true;
  }
  if (closest !== nearest || interactButton.hidden === Boolean(closest)) {
    nearest = closest;
    interactButton.hidden = !nearest;
    if (nearest) interactButton.querySelector('span').textContent = allTaken() ? '製作明信片' : `取景 · ${nearest.name}`;
  }
  const now = performance.now();
  if (now - lastRadar > 60) {
    lastRadar = now;
    renderRadar(frame, selected);
    const dx = selected ? selected.x - frame.x : 0;
    const dz = selected ? selected.z - frame.z : 0;
    const forward = -dx * Math.sin(frame.cameraHeading) - dz * Math.cos(frame.cameraHeading);
    const right = dx * Math.cos(frame.cameraHeading) - dz * Math.sin(frame.cameraHeading);
    byId('bearing').hidden = !selected;
    byId('direction').style.transform = `rotate(${Math.atan2(right, forward)}rad)`;
    byId('distance').textContent = Math.hypot(dx, dz) <= 5.4 ? '已到取景點' : '朝標記前進';
  }
  if (now - lastSave > 4000) {
    lastSave = now;
    storeSave();
  }
}

for (const stop of stops) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'route-item';
  button.addEventListener('click', () => chooseStop(stop));
  const labels = document.createElement('span');
  const label = document.createElement('b');
  label.textContent = stop.name;
  const english = document.createElement('small');
  english.textContent = stop.english;
  labels.append(label, english);
  const checked = document.createElement('span');
  checked.textContent = '✓';
  checked.className = 'checked';
  checked.hidden = true;
  checked.setAttribute('aria-hidden', 'true');
  button.append(stamp(stop), labels, checked);
  route.append(button);
  cards.set(stop.id, { button, checked });
  const marker = document.createElement('span');
  marker.className = 'marker';
  marker.textContent = stop.name;
  marker.hidden = true;
  markers.set(stop.id, marker);
  byId('markers').append(marker);
}

const runtime = createRuntime({
  canvas: byId('world'),
  onFrame,
  onInteract: triggerInteract,
  onError(error) {
    failed = true;
    start.disabled = true;
    byId('load-error').hidden = false;
    console.error(error);
    if (active) {
      storeSave();
      active = false;
      nearest = null;
      if (dialog.open) dialog.close();
      syncMode();
    }
  }
});

game = readSave() ?? freshSave();
start.disabled = failed;
start.addEventListener('click', begin);
byId('album').addEventListener('click', showAlbum);
byId('instructions').addEventListener('click', showInstructions);
byId('recenter').addEventListener('click', () => runtime.resetView());
byId('home').addEventListener('click', () => {
  if (!active) return;
  storeSave({ showError: true });
  active = false;
  nearest = null;
  syncMode();
  start.focus();
});
sound.addEventListener('click', () => {
  game.sound = !game.sound;
  if (game.sound) playChime([440, 659]);
  updateSound();
  storeSave({ soundOnly: true });
});
interactButton.addEventListener('click', triggerInteract);
dialog.addEventListener('close', () => {
  syncMode();
  if (active && !document.activeElement?.matches('#album, #instructions, .route-item')) byId('world').focus({ preventScroll: true });
});
byId('world').tabIndex = -1;

let stickPointer = null;
function pointStick(event) {
  const rect = stick.getBoundingClientRect();
  const dx = event.clientX - rect.x - rect.width / 2;
  const dy = event.clientY - rect.y - rect.height / 2;
  const radius = rect.width * .33;
  const limit = Math.max(radius, Math.hypot(dx, dy));
  const x = dx / limit;
  const y = dy / limit;
  stick.firstElementChild.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px)`;
  runtime.setJoystick(x, y);
}
stick.addEventListener('pointerdown', (event) => {
  if (stickPointer !== null) return;
  stickPointer = event.pointerId;
  stick.setPointerCapture(stickPointer);
  pointStick(event);
});
stick.addEventListener('pointermove', (event) => {
  if (event.pointerId === stickPointer) pointStick(event);
});
function stopStick(event) {
  if (event.pointerId !== stickPointer) return;
  stickPointer = null;
  stick.firstElementChild.style.transform = '';
  runtime.setJoystick(0, 0);
}
stick.addEventListener('pointerup', stopStick);
stick.addEventListener('pointercancel', stopStick);
stick.addEventListener('lostpointercapture', stopStick);
window.addEventListener('pagehide', () => {
  if (!active || !lastFrame) return;
  game.position = { x: lastFrame.x, z: lastFrame.z };
  storeSave();
});
updateSound();
syncMode();
